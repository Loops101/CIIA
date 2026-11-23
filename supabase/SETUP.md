# Supabase setup (about 10 minutes)

1. Create a project at supabase.com (pick a region close to Nairobi, e.g. eu-west / Frankfurt or London).
2. **SQL Editor** > New query > paste `supabase/schema.sql` > Run.
3. **Project Settings > API**: copy the *Project URL* and the *anon public* key into
   `assets/js/supabase-config.js`. Never use the `service_role` key in this repo.
4. **Authentication > Users > Add user**: create your admin account (email + password).
5. Back in the SQL Editor, run (with your email):
   `insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';`
6. **Authentication > Providers > Email**: turn OFF "Allow new users to sign up".
   **Authentication > URL Configuration**: set Site URL to your domain.
7. Open `/admin/admin.html`, sign in, change anything and save: a "Saved to cloud" toast
   confirms it reached the `site_content` table.

## Where things land
- Chatbot + contact-form leads: **Table Editor > leads** (filter by `status = 'new'`).
- Admin panel content: `site_content` (one JSON row per section).

## Security notes
- The anon key is public; Row Level Security is the protection. Visitors can only
  INSERT leads and READ site_content. Only users in `admins` can read leads or edit content.
- The public contact form still sends email via Web3Forms; the Supabase save is additive.
- To limit spam on the lead insert, add Cloudflare Turnstile or a Supabase Edge Function
  with rate limiting later.
