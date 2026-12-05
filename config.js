// Buynew Original Products — Site & Cloud Database Configuration
// ---------------------------------------------------------------
// OPTION 1 (Free Cloud Shared Database + Secure Login on Netlify / Vercel / GitHub Pages):
//   Paste your Supabase Project URL and Anon Public Key below.
//   Follow the beginner steps in README.md to get these in 3 minutes.
//
// OPTION 2 (Run Locally or on Node.js Hosting with `node server.js`):
//   Leave SUPABASE_URL and SUPABASE_ANON_KEY empty ("").
//   The website will automatically connect to server.js's shared database & secure login!

window.BUYNEW_CONFIG = {
  SITE_NAME: "Buynew Original Products",
  SITE_URL: "https://buyneworiginal.pages.dev", // Update if Cloudflare gives a different *.pages.dev or custom domain
  SUPABASE_URL: "", // e.g. "https://xyzcompany.supabase.co"
  SUPABASE_ANON_KEY: "", // Your Supabase public anon key
  ALLOW_PUBLIC_LOCAL_DEMO: false // Keeps demo Admin disabled on public websites until Supabase is configured
};
