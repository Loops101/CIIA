/* CIIA - Supabase client for the public site.
   Exposes window.CIIA_DB. If Supabase isn't configured or fails to load, every
   method resolves quietly so the website keeps working. */
(function () {
  "use strict";

  const cfg = window.CIIA_SUPABASE || {};
  const configured =
    cfg.url && cfg.anonKey && !/YOUR-/.test(cfg.url + cfg.anonKey);
  let client = null;

  function getClient() {
    if (client) return client;
    if (!configured || !window.supabase || !window.supabase.createClient) return null;
    client = window.supabase.createClient(cfg.url, cfg.anonKey);
    return client;
  }

  const clean = (v, max) =>
    typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null;

  window.CIIA_DB = {
    isConfigured: () => !!getClient(),

    /** Save a lead. lead = { source, name, email?, phone?, message?, original_question? } */
    async submitLead(lead) {
      const db = getClient();
      if (!db) return { ok: false, error: "Supabase not configured" };
      const row = {
        source: lead.source === "contact_form" ? "contact_form" : "chatbot",
        name: clean(lead.name, 120) || "Unknown",
        email: clean(lead.email, 254),
        phone: clean(lead.phone, 40),
        message: clean(lead.message, 5000),
        original_question: clean(lead.original_question, 1000),
      };
      // No .select(): anonymous users may insert but never read leads back.
      const { error } = await db.from("leads").insert(row);
      if (error) console.error("[CIIA_DB] lead not saved:", error.message);
      return { ok: !error, error: error && error.message };
    },

    /** Read published content. Returns { hero: {...}, stats: [...], ... } */
    async getContent(keys, opts) {
      const db = getClient();
      if (!db) return opts && opts.strict ? null : {};
      let q = db.from("site_content").select("key,value");
      if (keys && keys.length) q = q.in("key", keys);
      const { data, error } = await q;
      if (error) {
        console.error("[CIIA_DB] content not loaded:", error.message);
        return opts && opts.strict ? null : {};
      }
      return Object.fromEntries(data.map((r) => [r.key, r.value]));
    },
  };
})();
