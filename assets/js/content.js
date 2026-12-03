/* CIIA - content from the database, with the page itself as the fallback.
   Every page ships with its content already in the HTML. This script asks Supabase
   (site_content) for newer versions of: contact, hero, stats, posts, postCategories
   and swaps them in. If Supabase is unreachable, nothing changes and the built-in
   content stays. Last good copy is cached so repeat visits update instantly.
   Also powers the article reader behind every "Read More" link. */
(function () {
  "use strict";

  const CACHE_KEY = "ciia_content_v1";
  const KEYS = ["contact", "hero", "stats", "posts", "postCategories"];
  const DEF = window.CIIA_CONTENT_DEFAULT || {};
  const POST_HASH = /^#post-([a-z0-9-]{3,80})$/;
  const DEFAULT_GRADIENT = "linear-gradient(135deg, #1a2a1a, #0b9543)";

  /* ---------- helpers ---------- */
  const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
  const str = (v) => (typeof v === "string" ? v.trim() : "");
  const safeHref = (u) => {
    u = str(u);
    return /^(https?:\/\/|mailto:|tel:|#|\/|[\w.-]+\.html(?:#[\w-]*)?$)/i.test(u) ? u : "";
  };
  const safeGradient = (g) => (/^linear-gradient\([#a-z0-9(),.%\s-]+\)$/i.test(str(g)) ? str(g) : DEFAULT_GRADIENT);

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v === undefined || v === null || v === false) return;
      el.setAttribute(k, v === true ? "" : v);
    });
    kids.flat().forEach((k) => {
      if (k === null || k === undefined || k === false) return;
      el.append(k.nodeType ? k : document.createTextNode(String(k)));
    });
    return el;
  }
  const icon = (cls) => h("i", { class: cls, "aria-hidden": "true" });

  function setLastText(el, text) {
    if (!el) return;
    const nodes = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
    const t = " " + text + " ";
    if (nodes.length) nodes[nodes.length - 1].textContent = t;
    else el.append(document.createTextNode(t));
  }

  /* ---------- contact (feeds window.CIIA_DETAILS, which every page already uses) ---------- */
  function applyContact(c) {
    const d = window.CIIA_DETAILS;
    if (!d || !isObj(c)) return;
    d.contact = d.contact || {};
    d.contact.office = d.contact.office || {};
    d.social = d.social || {};
    const set = (obj, key, val) => { if (str(val)) obj[key] = str(val); };
    set(d.contact, "phone", c.phone);
    set(d.contact, "phoneDisplay", c.phoneDisplay);
    set(d.contact, "email", c.email);
    set(d.contact, "hours", c.hours);
    const wa = String(c.whatsapp || "").replace(/\D/g, "");
    if (wa) { d.contact.whatsapp = wa; d.social.whatsapp = "https://wa.me/" + wa; }
    set(d.contact.office, "building", c.street);
    set(d.contact.office, "street", c.street2);
    set(d.contact.office, "city", c.city);
    const web = (v) => (/^https?:\/\//i.test(str(v)) ? str(v) : "");
    if (web(c.fb)) d.social.facebook = web(c.fb);
    if (web(c.tw)) d.social.x = web(c.tw);
    if (web(c.li)) d.social.linkedin = web(c.li);
    if (web(c.ig)) d.social.instagram = web(c.ig);
    if (window.applySiteDetails) window.applySiteDetails();
  }

  /* ---------- home hero ---------- */
  function applyHero(c) {
    const hero = document.getElementById("hero");
    if (!hero || !isObj(c)) return;
    const q = (s) => hero.querySelector(s);
    if (str(c.badge)) setLastText(q(".hero-badge"), str(c.badge));
    if (str(c.titleBefore) || str(c.titleEm) || str(c.titleAfter)) {
      const t = q(".hero-title");
      if (t) {
        t.replaceChildren(
          document.createTextNode(str(c.titleBefore) + " "),
          h("em", {}, str(c.titleEm)),
          document.createTextNode(" " + str(c.titleAfter)),
        );
      }
    }
    if (str(c.subtitle) && q(".hero-subtitle")) q(".hero-subtitle").textContent = str(c.subtitle);
    const ctas = hero.querySelectorAll(".hero-cta a");
    [[c.cta1Text, c.cta1Link], [c.cta2Text, c.cta2Link]].forEach(([text, link], i) => {
      const a = ctas[i];
      if (!a) return;
      if (str(text)) setLastText(a, str(text));
      if (safeHref(link)) a.setAttribute("href", safeHref(link));
    });
    const tags = str(c.tags).split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    hero.querySelectorAll(".hero-feature-tag").forEach((el, i) => { if (tags[i]) setLastText(el, tags[i]); });
    if (str(c.partnersLabel) && q(".hero-partners-label")) q(".hero-partners-label").textContent = str(c.partnersLabel);
    const chips = str(c.partners).split(",").map((s) => s.trim()).filter(Boolean);
    const box = q(".hero-partner-logos");
    if (box && chips.length) box.replaceChildren(...chips.map((n) => h("span", { class: "partner-chip" }, n)));
  }

  /* ---------- stats bar ---------- */
  function applyStats(list) {
    const bar = document.querySelector(".stats-bar-inner");
    if (!bar || !Array.isArray(list) || !list.length) return;
    const items = [...bar.querySelectorAll(".stat-bar-item")];
    if (!items.length) return;
    while (items.length < list.length) {
      const clone = items[items.length - 1].cloneNode(true);
      bar.append(clone);
      items.push(clone);
    }
    items.forEach((el, i) => {
      const s = list[i];
      if (!isObj(s)) { el.style.display = "none"; return; }
      el.style.display = "";
      const num = Number(s.num);
      const span = el.querySelector("[data-count]");
      if (span && Number.isFinite(num)) { span.setAttribute("data-count", String(num)); span.textContent = String(num); }
      const suf = el.querySelector(".suffix");
      if (suf) suf.textContent = str(s.suffix);
      const lab = el.querySelector(".stat-bar-label");
      if (lab) lab.textContent = str(s.label);
    });
  }

  /* ---------- posts (insights page) ---------- */
  let livePosts = null;
  let liveCats = null;
  const cats = () => Object.assign({}, DEF.postCategories || {}, liveCats || {});
  const catInfo = (key) => {
    const c = cats()[key] || {};
    return { label: str(c.label) || (key ? key.charAt(0).toUpperCase() + key.slice(1) : "Insights"), gradient: safeGradient(c.gradient) };
  };
  const allPosts = () => (Array.isArray(livePosts) ? livePosts : DEF.posts || []);
  const visible = (p) => isObj(p) && p.published !== false && /^[a-z0-9-]{3,80}$/.test(p.id || "") && str(p.title);

  function scrapeCard(id) {
    const card = document.querySelector('.blog-card[data-post-id="' + id + '"]');
    if (!card) return null;
    const meta = [...card.querySelectorAll(".blog-meta span")].map((s) => s.textContent.trim());
    return {
      id, title: (card.querySelector("h3") || {}).textContent || "", summary: (card.querySelector(".blog-card-body p") || {}).textContent || "",
      category: card.dataset.category || "", author: meta[0] || "", readtime: meta[1] || "", date: meta[2] || "", body: "",
    };
  }
  const findPost = (id) =>
    allPosts().find((p) => p.id === id) || (DEF.posts || []).find((p) => p.id === id) || scrapeCard(id);

  function blogCard(p) {
    const c = catInfo(p.category);
    return h(
      "article",
      { class: "blog-card", "data-category": p.category || "", "data-post-id": p.id },
      h("div", { class: "blog-card-img", style: "background: " + c.gradient }, str(p.emoji) + " ", h("span", { class: "blog-cat" }, c.label)),
      h(
        "div",
        { class: "blog-card-body" },
        h("div", { class: "blog-meta" },
          h("span", {}, icon("fas fa-user"), " " + str(p.author)),
          h("span", {}, icon("far fa-clock"), " " + str(p.readtime)),
          h("span", {}, str(p.date))),
        h("h3", {}, str(p.title)),
        h("p", {}, str(p.summary)),
        h("a", { href: "#post-" + p.id, class: "blog-read-more", "data-post-open": p.id }, "Read More ", icon("fas fa-arrow-right")),
      ),
    );
  }

  function applyPosts() {
    const grid = document.getElementById("blogGrid");
    if (!grid || !Array.isArray(livePosts)) return;
    const list = livePosts.filter(visible);
    if (!list.length) return;
    const featured = list.find((p) => p.featured);
    const rest = list.filter((p) => p !== featured);
    grid.replaceChildren(...rest.map(blogCard));
    if (featured) {
      const f = (k) => document.querySelector('[data-feat="' + k + '"]');
      const c = catInfo(featured.category);
      if (f("cat")) f("cat").textContent = c.label;
      if (f("title")) f("title").textContent = str(featured.title);
      if (f("summary")) f("summary").textContent = str(featured.summary);
      if (f("author")) f("author").textContent = str(featured.author);
      if (f("meta")) f("meta").textContent = str(featured.date) + " · " + str(featured.readtime);
      if (f("link")) { f("link").setAttribute("href", "#post-" + featured.id); f("link").setAttribute("data-post-open", featured.id); }
    }
    if (window.CIIA_refilter) window.CIIA_refilter();
  }

  // Updating the address bar can be refused (e.g. pages opened straight from disk); never let that break the UI.
  function setHash(hash) {
    try { history.replaceState(null, "", location.pathname + location.search + hash); } catch (e) { /* ignore */ }
  }

  /* ---------- article reader ---------- */
  let reader, readerBody, lastFocus;

  function inline(text) {
    const out = [];
    String(text).split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).forEach((part) => {
      let m;
      if ((m = /^\*\*([^*]+)\*\*$/.exec(part))) out.push(h("strong", {}, m[1]));
      else if ((m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part))) {
        const href = safeHref(m[2]);
        out.push(href ? h("a", { href }, m[1]) : m[1]);
      } else if (part) out.push(part);
    });
    return out;
  }

  /* Simple formatting for article bodies: blank line = new paragraph, "## " heading,
     "- " bullets, "1. " numbered list, **bold**, [text](link). */
  function renderBody(body) {
    const box = h("div", { class: "reader-body" });
    String(body).replace(/\r/g, "").split(/\n{2,}/).forEach((block) => {
      const lines = block.split("\n").map((l) => l.trimEnd()).filter((l) => l.trim());
      if (!lines.length) return;
      if (/^##\s+/.test(lines[0])) {
        box.append(h("h3", {}, ...inline(lines[0].replace(/^##\s+/, ""))));
        lines.shift();
        if (!lines.length) return;
      }
      if (lines.every((l) => /^[-•]\s+/.test(l))) box.append(h("ul", {}, ...lines.map((l) => h("li", {}, ...inline(l.replace(/^[-•]\s+/, ""))))));
      else if (lines.every((l) => /^\d+[.)]\s+/.test(l))) box.append(h("ol", {}, ...lines.map((l) => h("li", {}, ...inline(l.replace(/^\d+[.)]\s+/, ""))))));
      else {
        const kids = [];
        lines.forEach((l, i) => { if (i) kids.push(h("br")); kids.push(...inline(l)); });
        box.append(h("p", {}, ...kids));
      }
    });
    return box;
  }

  function ensureReader() {
    if (reader) return;
    reader = h(
      "div",
      { id: "postReader", class: "team-modal reader-modal", hidden: true },
      h("div", { class: "team-modal-backdrop", "data-close": "" }),
      h(
        "div",
        { class: "team-modal-dialog", role: "dialog", "aria-modal": "true", "aria-labelledby": "readerTitle", tabindex: "-1" },
        h("button", { type: "button", class: "team-modal-close", "data-close": "", "aria-label": "Close article" }, "×"),
        (readerBody = h("div", { id: "readerBody" })),
      ),
    );
    document.body.append(reader);
    reader.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeReader(); });
    document.addEventListener("keydown", (e) => {
      if (reader.hidden) return;
      if (e.key === "Escape") return closeReader();
      if (e.key !== "Tab") return;
      const dlg = reader.querySelector(".team-modal-dialog");
      const f = [...dlg.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])')].filter((n) => !n.disabled);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  function postView(p) {
    const c = catInfo(p.category);
    const wa = window.CIIA_DETAILS && window.CIIA_DETAILS.social && window.CIIA_DETAILS.social.whatsapp;
    const copy = h("button", { type: "button", class: "team-copy" }, icon("fas fa-link"), " Copy link");
    copy.addEventListener("click", async () => {
      const url = location.href.split("#")[0] + "#post-" + p.id;
      try { await navigator.clipboard.writeText(url); copy.textContent = "Link copied"; } catch (e) { window.prompt("Copy this link:", url); }
      setTimeout(() => copy.replaceChildren(icon("fas fa-link"), " Copy link"), 2000);
    });
    return h(
      "div",
      {},
      h("span", { class: "reader-cat", style: "background: " + c.gradient }, c.label),
      h("h3", { id: "readerTitle" }, str(p.title)),
      h("div", { class: "reader-meta" },
        p.author ? h("span", {}, icon("fas fa-user"), " " + str(p.author)) : null,
        p.readtime ? h("span", {}, icon("far fa-clock"), " " + str(p.readtime)) : null,
        p.date ? h("span", {}, str(p.date)) : null),
      str(p.body)
        ? renderBody(p.body)
        : h("div", { class: "reader-body" },
            h("p", {}, str(p.summary)),
            h("div", { class: "reader-notice" }, icon("fas fa-pen-nib"), " The full article is being prepared. In the meantime, our advisors are happy to talk you through this topic.")),
      h("div", { class: "reader-actions" },
        h("a", { class: "btn-primary-ciia", href: "contact.html#advisor" }, icon("fas fa-phone-alt"), " Talk to an advisor"),
        wa ? h("a", { class: "btn-secondary-ciia reader-wa", href: wa, target: "_blank", rel: "noopener" }, icon("fab fa-whatsapp"), " WhatsApp") : null,
        copy),
    );
  }

  function missingView() {
    return h("div", {}, h("h3", { id: "readerTitle" }, "Article not found"),
      h("div", { class: "reader-body" }, h("p", {}, "We couldn't find that article. It may have been moved or unpublished."),
        h("p", {}, h("a", { href: "insights.html" }, "Browse all insights"))));
  }

  function openPost(id, updateHash) {
    ensureReader();
    const p = findPost(id);
    readerBody.replaceChildren(p && p.published !== false ? postView(p) : missingView());
    if (reader.hidden) lastFocus = document.activeElement;
    reader.hidden = false;
    document.body.classList.add("team-modal-open");
    reader.querySelector(".team-modal-dialog").scrollTop = 0;
    reader.querySelector(".team-modal-close").focus();
    if (updateHash) setHash("#post-" + id);
  }

  function closeReader(skipHash) {
    if (!reader || reader.hidden) return;
    reader.hidden = true;
    document.body.classList.remove("team-modal-open");
    if (skipHash !== true && POST_HASH.test(location.hash)) setHash("");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function openFromHash() {
    if (!document.getElementById("blogGrid")) return;
    const m = POST_HASH.exec(location.hash);
    if (m) openPost(m[1], false);
    else closeReader(true);
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-post-open]");
    if (!a) return;
    e.preventDefault();
    openPost(a.getAttribute("data-post-open"), true);
  });
  window.addEventListener("hashchange", openFromHash);

  /* ---------- load: cache first, then the database ---------- */
  const APPLY = {
    contact: applyContact,
    hero: applyHero,
    stats: applyStats,
    posts: (v) => { if (Array.isArray(v)) { livePosts = v; applyPosts(); } },
    postCategories: (v) => { if (isObj(v)) { liveCats = v; applyPosts(); } },
  };
  const applyAll = (c) => KEYS.forEach((k) => { if (c && c[k] !== undefined) { try { APPLY[k](c[k]); } catch (e) { console.error("[CIIA content]", k, e); } } });

  function readCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); } catch (e) { return null; }
  }
  function writeCache(c) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(c)); } catch (e) { /* private mode etc. */ }
  }

  async function fetchFresh() {
    const cfg = window.CIIA_SUPABASE || {};
    if (!(cfg.url && cfg.anonKey) || /YOUR-/.test(cfg.url + cfg.anonKey) || !window.CIIA_DB) return null;
    try {
      return await Promise.race([window.CIIA_DB.getContent(KEYS, { strict: true }), new Promise((r) => setTimeout(() => r(null), 6000))]);
    } catch (e) { return null; }
  }

  async function init() {
    const cached = readCache();
    if (cached) applyAll(cached);
    openFromHash(); // deep links work straight away, from the cache or the built-in file
    const fresh = await fetchFresh();
    if (fresh && Object.keys(fresh).length && JSON.stringify(fresh) !== JSON.stringify(cached)) {
      applyAll(fresh);
      writeCache(fresh);
      openFromHash(); // refresh an open article with the newest text
    }
  }

  window.CIIA_CONTENT = { applyAll, openPost };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
