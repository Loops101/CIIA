/* CIIA admin - Supabase login + cloud sync.
   Loaded AFTER admin.js. Uses its globals: state, deepMerge, persistState,
   renderPanel, showToast. Content is stored in public.site_content. */
(function () {
  "use strict";

  const cfg = window.CIIA_SUPABASE || {};
  const gate = document.getElementById("authGate");
  const form = document.getElementById("authForm");
  const msg = document.getElementById("authMsg");
  const configured = cfg.url && cfg.anonKey && !/YOUR-/.test(cfg.url + cfg.anonKey);

  const setMsg = (t) => { if (msg) msg.textContent = t || ""; };
  const lock = () => { if (gate) gate.style.display = "flex"; };
  const unlock = () => { if (gate) gate.style.display = "none"; };

  if (!configured || !window.supabase) {
    setMsg("Supabase isn't configured. Edit assets/js/supabase-config.js.");
    lock();
    return;
  }
  lock(); // locked until we confirm an admin session

  const db = window.supabase.createClient(cfg.url, cfg.anonKey);

  async function isAdmin(user) {
    const { data, error } = await db.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
    return !error && !!data;
  }

  async function pull() {
    const { data, error } = await db.from("site_content").select("key,value");
    if (error) { showToast("Could not load saved content: " + error.message, "red"); return; }
    if (!data.length) return; // first run: keep defaults, they get pushed on first save
    const remote = Object.fromEntries(data.map((r) => [r.key, r.value]));
    state = deepMerge(DEFAULT_STATE, remote);
    localStorage.setItem("ciia_admin_state", JSON.stringify(state)); // offline cache
    renderPanel("dashboard");
  }

  let timer = null;
  async function push() {
    const rows = Object.keys(state).map((key) => ({ key, value: state[key] }));
    const { error } = await db.from("site_content").upsert(rows, { onConflict: "key" });
    showToast(error ? "Cloud save failed: " + error.message : "Saved to cloud", error ? "red" : "green");
  }

  // Wrap persistState so every existing save also syncs (debounced).
  const localPersist = window.persistState;
  window.persistState = function () {
    localPersist();
    clearTimeout(timer);
    timer = setTimeout(push, 800);
  };

  async function enter(session) {
    if (!session || !(await isAdmin(session.user))) {
      if (session) { await db.auth.signOut(); setMsg("This account isn't authorised as an admin."); }
      lock();
      return;
    }
    unlock();
    await pull();
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setMsg("Signing in…");
    const { data, error } = await db.auth.signInWithPassword({
      email: form.email.value.trim(),
      password: form.password.value,
    });
    if (error) { setMsg(error.message); return; }
    setMsg("");
    form.password.value = "";
    enter(data.session);
  });

  window.ciiaSignOut = async () => { await db.auth.signOut(); lock(); };

  db.auth.getSession().then(({ data }) => enter(data.session));
})();
