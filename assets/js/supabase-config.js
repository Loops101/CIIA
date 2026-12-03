/* Supabase project settings.
   Use the PUBLISHABLE key (sb_publishable_...), or the legacy "anon" key on older projects.
   It is PUBLIC by design - Row Level Security (supabase/schema.sql) is what protects the data.
   NEVER put a secret key (sb_secret_...) or the legacy service_role key here. */
window.CIIA_SUPABASE = {
  url: "https://YOUR-PROJECT-REF.supabase.co",
  anonKey: "YOUR-PUBLISHABLE-KEY",
};
