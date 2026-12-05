# Buynew Original Products — Amazon & Flipkart Style Affiliate Storefront

A fast, mobile-first marketplace storefront for **Amazon**, **Flipkart**, and **Meesho** featuring **Mega Search with Autocomplete**, **Promo Carousel**, **Today's Deals**, **Sidebar Filters**, **Side-by-Side Product Comparison**, **Multi-App Shopping Bag**, **Pincode Delivery Notes**, **Recently Viewed History**, **SEO/Open Graph Metadata**, a **Shared Database**, and **Secure Admin Login**.

---

## Option 1: Fastest Setup on Your Computer (Shared Database + Secure Login)

No `npm install` needed—this project runs with Node.js's built-in modules.

1. Make sure **Node.js** (v18 or newer) is installed.
2. Open a terminal inside `buynew-original` and run:
   ```bash
   node server.js
   ```
3. Open **http://localhost:3000** in your browser.
4. Click **Admin** at the top right:
   - On first launch, create your admin email and password (minimum 8 characters).
   - Passwords are salted and hashed (`scrypt`) on the server (`data/auth.json`) and products are saved in `data/catalog.json`.

---

## Option 2: Free Live Website (Netlify / Vercel + Supabase Cloud DB)

1. Create a free project at **https://supabase.com**.
2. Open **SQL Editor → New Query**, paste `supabase-schema.sql`, and click **Run**.
3. Open **Authentication → Users → Add user** and create your admin email & password.
4. Copy that user's **UUID** from Authentication → Users and run in SQL Editor:
   ```sql
   insert into public.admin_users (user_id) values ('YOUR-USER-UUID');
   ```
   *(Only allow-listed UUIDs in `admin_users` can add/edit/delete products.)*
5. In **Project Settings → API**, copy your **Project URL** and **anon public key** into `config.js`.
6. Update `robots.txt` and `sitemap.xml` with your live domain.
7. Upload the folder to **Netlify Drop**, **Vercel**, or **GitHub Pages**.

---

## Marketplace Facilities Included

- **Header Mega Search & Autocomplete**: Category-scoped search (`All`, `Mobiles`, `Gadgets`, `Fashion`, `Home`) with instant product dropdown suggestions.
- **Pincode Delivery Checker**: Set a 6-digit Indian pincode in the header to show delivery guidance across product views.
- **Promo Banner Carousel & Category Icon Strip**: Quick jumps to Today's Deals, Under ₹499, Under ₹999, and category stores.
- **Sidebar & Mobile Drawer Filters**: Filter by Category, Shopping App (`Amazon`, `Flipkart`, `Meesho`), Price Range, Star Rating, Discount %, and Today's Deals.
- **Side-by-Side Compare (`⇄ Compare`)**: Compare up to 3 products in a table (price, rating, apps, key features, pros/cons, and Buy Now).
- **Multi-App Checkout Bag (`🛒 Bag`)**: Shortlist multiple products, choose which app (`Amazon`, `Flipkart`, or `Meesho`) to buy each item from, view estimated savings, and tap `Buy ↗` per item.
- **Recently Viewed & Similar Products**: Automatic browsing history strip and related category recommendations inside product pages.

---

## Affiliate & Data Integrity Notes

- Use only approved affiliate links from your own eligible (18+) Amazon Associates, Flipkart Affiliate, and Meesho accounts.
- Starter ratings, review counts, prices, and discounts in `data/catalog.json` are illustrative placeholders—replace them with verified details before public launch.
