# Supabase setup (about 10 minutes)

1. Create a project at supabase.com (pick a region close to Nairobi, e.g. eu-west / Frankfurt or London).
2. **SQL Editor** > New query > paste `supabase/schema.sql` > Run.
3. **Project Settings > API Keys**: copy the *Project URL* and the **publishable key** (`sb_publishable_...`)
   into `assets/js/supabase-config.js`. Older projects show the same thing as the legacy *anon* key (Legacy API Keys
   tab); it works identically, but Supabase is retiring it by the end of 2026, so prefer the publishable key.
   If you don't see a publishable key, click "Create new API Keys". NEVER put the *secret* key
   (`sb_secret_...`) or the legacy `service_role` key anywhere in this repo.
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

## Team directory (About page + nametag QR codes)
- Manage people in **Admin > Team**. Each person gets a permanent link
  `https://www.ciia.co.ke/about.html#team-<id>`; open a member to copy it or download the QR as SVG.
  The base address comes from `site.url` in `assets/js/details.js`.
- Once Supabase is connected, the About page shows ONLY what is saved in the `team` row of `site_content`.
  The admin uploads only the sections you actually change, so the team is published when you edit it:
  replace the three SAMPLE members with real people (or delete them), then save.
  Until then visitors see "couldn't load the team directory" rather than stale or sample people.
- Team data is public (the table is world-readable by design). Only add details you're happy to publish.
- Team data is deliberately NOT cached in the browser: a removed or deactivated person must stop verifying immediately.

## Testing locally (no .env needed)
This is a plain static site: nothing reads environment variables, so there is no `.env`. The config file is public by design.
1. Serve the folder over http (don't double-click the files): `python3 -m http.server 8000`, then open
   http://localhost:8000 (admin: http://localhost:8000/admin/admin.html). VS Code "Live Server" or `npx serve` also work.
2. With the placeholder config the site runs in demo mode: sample team profiles, leads not saved, admin locked.
3. To test the real thing, use a separate free Supabase project for development: paste its URL + publishable key into
   `assets/js/supabase-config.js`, run `supabase/schema.sql`, add a test admin (steps 4-5 above).
   (Fully offline alternative: Supabase CLI + Docker, `supabase start`, which prints a local URL and publishable key.)
4. Quick checks in the browser console:
   - `CIIA_DB.isConfigured()`  -> true
   - `await CIIA_DB.submitLead({source:"chatbot", name:"Test"})`  -> {ok: true}; the row appears in Table Editor > leads
   - Visitors must NOT be able to read leads: `(await supabase.createClient(CIIA_SUPABASE.url, CIIA_SUPABASE.anonKey).from("leads").select()).data`  -> [] even though rows exist

## What comes from the database (with the page as fallback)
Every page still ships with its content in the HTML (and `assets/js/content-default.js`), so the site works if
Supabase is down. `assets/js/content.js` asks `site_content` for newer versions and swaps them in; the last good
copy is cached in the visitor's browser so repeat visits update instantly.

| Admin section | Where it shows | Database key |
|---|---|---|
| Contact (phone, email, WhatsApp, address, social links) | every page (header, footer, contact page) | `contact` |
| Hero (headline, subtitle, buttons, tags, partner chips) | home page | `hero` |
| Stats | home page stats bar | `stats` |
| Insights (articles) | Insights page, incl. the "Read More" reader | `posts` |
| Team | About page + nametag QR links | `team` |

- The admin uploads only the sections you changed, never everything, so an untouched section can't overwrite the live site.
- Not yet database-driven (still edited in the HTML files): testimonials, product pages, FAQs, partners, SEO tags,
  brand colours, section visibility, opening hours.
- Writing an article: Admin > Insights > New Article. Leave a blank line between paragraphs; `## Heading`, `- bullet`,
  `1. numbered`, `**bold**`, `[text](https://link)`. Each article has a shareable link `insights.html#post-<id>`.
  Articles with no body show the summary and a "full article is being prepared" note.
