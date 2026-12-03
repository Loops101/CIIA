/* CIIA - Team cards + verification profiles (about.html).
   - Cards open a profile pop-up.
   - Each person has a stable link: about.html#team-<id>  (used by nametag QR codes).
   - Live data comes from Supabase (site_content, key "team"). Freshness matters
     for verification, so it is never cached. If Supabase is configured but can't be
     reached we say so instead of showing possibly outdated people. */
(function () {
  "use strict";

  const grid = document.getElementById("team-grid");
  const modal = document.getElementById("teamModal");
  if (!grid || !modal) return;

  const statusEl = document.getElementById("team-status");
  const body = document.getElementById("teamModalBody");
  const dialog = modal.querySelector(".team-modal-dialog");
  const contact = (window.CIIA_DETAILS && window.CIIA_DETAILS.contact) || {};
  const ID_RE = /^[a-z0-9-]{3,60}$/;
  const HASH_RE = /^#team-([a-z0-9-]{3,60})$/;

  let team = [];
  let mode = "loading"; // loading | live | demo | unavailable
  let lastFocus = null;

  // Updating the address bar can be refused (e.g. pages opened straight from disk); never let that break the UI.
  function setHash(hash) {
    try { history.replaceState(null, "", location.pathname + location.search + hash); } catch (e) { /* ignore */ }
  }

  /* ---------- tiny DOM helpers (no innerHTML: data comes from a database) ---------- */
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v === undefined || v === null || v === false) return;
      if (k === "text") el.textContent = v;
      else el.setAttribute(k, v === true ? "" : v);
    });
    kids.flat().forEach((k) => {
      if (k === null || k === undefined || k === false) return;
      el.append(k.nodeType ? k : document.createTextNode(String(k)));
    });
    return el;
  }
  const icon = (cls) => h("i", { class: cls, "aria-hidden": "true" });
  const safeUrl = (u) => (typeof u === "string" && /^(https?:\/\/|assets\/|\/)/.test(u.trim()) ? u.trim() : "");
  const initials = (name) =>
    String(name || "?").trim().split(/\s+/).slice(0, 2).map((w) => w[0] || "").join("").toUpperCase() || "?";
  const valid = (m) => m && typeof m === "object" && ID_RE.test(m.id || "") && typeof m.name === "string" && m.name.trim();

  function avatar(m, cls) {
    const url = safeUrl(m.photo);
    return url
      ? h("img", { class: cls, src: url, alt: "", loading: "lazy" })
      : h("div", { class: cls + " is-initials", "aria-hidden": "true" }, initials(m.name));
  }

  /* ---------- grid ---------- */
  function setStatus(msg, kind) {
    if (!statusEl) return;
    statusEl.replaceChildren();
    statusEl.className = "team-status" + (kind ? " " + kind : "");
    if (msg) statusEl.append(icon(kind === "warn" ? "fas fa-exclamation-circle" : "fas fa-info-circle"), " " + msg);
  }

  function officeLine() {
    return contact.phone
      ? h("a", { href: "tel:" + contact.phone }, contact.phoneDisplay || contact.phone)
      : "our office";
  }

  function renderGrid() {
    grid.replaceChildren();
    if (mode === "unavailable") {
      grid.append(
        h("p", { class: "team-empty" }, "We couldn't load the team directory right now. To confirm who you're dealing with, please call us on ", officeLine(), "."),
      );
      return;
    }
    const people = team.filter((m) => m.active !== false);
    if (!people.length) {
      grid.append(h("p", { class: "team-empty" }, "Team profiles will appear here soon."));
      return;
    }
    people.forEach((m) => {
      const card = h(
        "button",
        { type: "button", class: "team-card", "data-id": m.id, "aria-label": "View profile of " + m.name },
        avatar(m, "team-avatar"),
        h("span", { class: "team-card-name" }, m.name),
        h("span", { class: "team-card-role" }, m.role || ""),
        h("span", { class: "team-card-cta" }, "View profile ", icon("fas fa-arrow-right")),
      );
      grid.append(card);
    });
  }

  /* ---------- modal views ---------- */
  function callOffice() {
    return h("p", { class: "team-modal-help" }, icon("fas fa-phone-alt"), " Not sure? Call our office on ", officeLine(), " to confirm.");
  }

  function copyButton(id) {
    const btn = h("button", { type: "button", class: "team-copy" }, icon("fas fa-link"), " Copy profile link");
    btn.addEventListener("click", async () => {
      const url = location.href.split("#")[0] + "#team-" + id;
      try {
        await navigator.clipboard.writeText(url);
        btn.textContent = "Link copied";
      } catch (e) {
        window.prompt("Copy this link:", url);
      }
      setTimeout(() => { btn.replaceChildren(icon("fas fa-link"), " Copy profile link"); }, 2000);
    });
    return btn;
  }

  function profileView(m) {
    const rows = [["Staff ID", m.staffId], ["Department", m.department]].filter((r) => r[1]);
    const list = h("dl", { class: "team-facts" });
    rows.forEach(([k, v]) => list.append(h("div", {}, h("dt", {}, k), h("dd", {}, v))));
    if (m.email && /^[^@\s]+@[^@\s]+$/.test(m.email))
      list.append(h("div", {}, h("dt", {}, "Email"), h("dd", {}, h("a", { href: "mailto:" + m.email }, m.email))));
    if (m.phone && /^[+\d][\d\s-]{5,}$/.test(m.phone))
      list.append(h("div", {}, h("dt", {}, "Phone"), h("dd", {}, h("a", { href: "tel:" + m.phone.replace(/[\s-]/g, "") }, m.phone))));

    return h(
      "div",
      {},
      h("div", { class: "team-badge ok" }, icon("fas fa-check-circle"), m.demo ? " Sample profile" : " Verified CIIA team member"),
      h("div", { class: "team-modal-head" }, avatar(m, "team-avatar lg"), h("div", {}, h("h3", { id: "teamModalName" }, m.name), h("p", { class: "team-modal-role" }, m.role || ""))),
      list,
      m.bio ? h("p", { class: "team-modal-bio" }, m.bio) : null,
      callOffice(),
      copyButton(m.id),
    );
  }

  function inactiveView(m) {
    return h(
      "div",
      {},
      h("div", { class: "team-badge bad" }, icon("fas fa-times-circle"), " Not a current team member"),
      h("h3", { id: "teamModalName" }, m.name),
      h("p", { class: "team-modal-bio" }, "This person is no longer with CIIA. Please don't share personal or payment details with them."),
      callOffice(),
    );
  }

  function notFoundView() {
    return h(
      "div",
      {},
      h("div", { class: "team-badge bad" }, icon("fas fa-exclamation-triangle"), " We couldn't verify this link"),
      h("h3", { id: "teamModalName" }, "No matching team member"),
      h("p", { class: "team-modal-bio" }, "We couldn't find a current CIIA team member for this link. Please don't share personal or payment details until you've confirmed their identity."),
      callOffice(),
    );
  }

  function unavailableView() {
    return h(
      "div",
      {},
      h("div", { class: "team-badge warn" }, icon("fas fa-exclamation-circle"), " Can't check right now"),
      h("h3", { id: "teamModalName" }, "Verification unavailable"),
      h("p", { class: "team-modal-bio" }, "We couldn't load our team records just now. Please try again shortly."),
      callOffice(),
    );
  }

  /* ---------- open / close ---------- */
  function show(node) {
    body.replaceChildren(node);
    if (modal.hidden) lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("team-modal-open");
    dialog.scrollTop = 0;
    (modal.querySelector(".team-modal-close") || dialog).focus();
  }

  function openById(id) {
    if (mode === "unavailable") return show(unavailableView());
    const m = team.find((x) => x.id === id);
    if (!m) return show(notFoundView());
    show(m.active === false ? inactiveView(m) : profileView(m));
  }

  function closeModal(updateHash) {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("team-modal-open");
    if (updateHash !== false && HASH_RE.test(location.hash))
      setHash("#team");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function openFromHash() {
    const m = HASH_RE.exec(location.hash);
    if (m) {
      const section = document.getElementById("team");
      if (section) section.scrollIntoView();
      openById(m[1]);
    } else {
      closeModal(false);
    }
  }

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".team-card");
    if (!card) return;
    const id = card.dataset.id;
    openById(id);
    setHash("#team-" + id);
  });

  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") return closeModal();
    if (e.key !== "Tab") return;
    const f = [...dialog.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])')].filter((n) => !n.disabled);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  window.addEventListener("hashchange", openFromHash);

  /* ---------- load ---------- */
  async function init() {
    const cfg = window.CIIA_SUPABASE || {};
    const expectLive = !!(cfg.url && cfg.anonKey && !/YOUR-/.test(cfg.url + cfg.anonKey));

    if (expectLive) {
      setStatus("Checking live team records…");
      let res = null;
      try {
        const db = window.CIIA_DB;
        res = db
          ? await Promise.race([db.getContent(["team"], { strict: true }), new Promise((r) => setTimeout(() => r(null), 7000))])
          : null;
      } catch (e) { res = null; }
      if (res && Array.isArray(res.team)) {
        team = res.team.filter(valid);
        mode = "live";
        setStatus("");
      } else {
        team = [];
        mode = "unavailable";
        setStatus("Live team records couldn't be loaded.", "warn");
      }
    } else {
      team = (window.CIIA_TEAM_DEFAULT || []).filter(valid);
      mode = "demo";
      setStatus("Sample profiles shown. Connect Supabase and add your team in Admin > Team.", "warn");
    }
    renderGrid();
    openFromHash();
  }

  init();
})();
