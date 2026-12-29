# dot-useless

A free public wall with **1,000 × 1,000 = 1,000,000 squares**.

- Claim one square for free by answering a math challenge.
- Each coordinate can only be claimed once (database unique constraint).
- Everyone can view claimed squares and colors.
- No checkout, no payments, and no paid square listings.

## Stack

- Static HTML canvas frontend
- Supabase Postgres for shared square state
- Supabase Edge Function for server-side claim checks
- Gemini API for AI-assisted math answer checking

## Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Deploy the Edge Function:

   ```sh
   supabase functions deploy claim-square
   supabase secrets set GEMINI_API_KEY=YOUR_KEY
   ```

   Supabase supplies `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to the function. Never put the service-role key in browser code.

4. In `index.html`, set `window.DOT_CONFIG.supabaseUrl` and `supabaseAnonKey` to your project's URL and public anon key.
5. Host the repository as a static site (GitHub Pages, Vercel, or another static host).

## One-hour video route

The UI labels this route as setup-pending. It is not enabled because a browser's video `ended` event can be faked. Add a trusted server-side video/ad provider callback before allowing a video to grant a square. Do not label a user-uploaded video as a paid ad unless it actually is one.

## Important limitations

- Math claims are checked by Gemini in the Edge Function. Set `GEMINI_API_KEY` as a Supabase secret; without it, math claims are disabled.
- The current challenge is generated in the browser. For a hardened public launch, move challenge generation and challenge IDs server-side, add rate limiting, and add moderation/reporting for display names.
- This repository contains source and setup instructions; it is not live until Supabase and hosting are configured.
