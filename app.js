const STORAGE_KEY = "buynew_original_products_v4";
const CHANNELS_KEY = "buynew_original_channels_v2";
const WISH_KEY = "buynew_original_wishlist_v1";
const CART_KEY = "buynew_original_cart_v1";
const COMPARE_KEY = "buynew_original_compare_v1";
const RECENT_KEY = "buynew_original_recent_v1";
const PINCODE_KEY = "buynew_original_pincode_v1";
const SUPA_SESSION_KEY = "buynew_supa_session_v1";

const starterProducts = [
  {
    id: "demo-1",
    name: "True Wireless Bluetooth Earbuds",
    brand: "AudioPick",
    category: "Gadgets & Electronics",
    price: 799,
    oldPrice: 1499,
    rating: 4.4,
    reviewCount: 1480,
    tag: "Under ₹999",
    isDeal: true,
    dealNote: "47% OFF · Today's Deal",
    emoji: "🎧",
    image: "assets/products/earbuds.svg",
    description: "Compact pocket earbuds for daily calls, reels, and music without spending a lot.",
    features: [
      "Up to 24 hours total playback with charging case",
      "USB-C fast charging support",
      "Touch controls for calls and tracks"
    ],
    pros: [
      "Lightweight pocket-friendly case",
      "Good value under ₹999 for daily use"
    ],
    cons: [
      "No active noise cancellation",
      "Average bass for heavy music listeners"
    ],
    platforms: { amazon: true, flipkart: true, meesho: false },
    primaryPlatform: "amazon",
    amazon: "",
    amazonPrice: 799,
    flipkart: "",
    flipkartPrice: 849,
    meesho: "",
    meeshoPrice: "",
    video: ""
  },
  {
    id: "demo-2",
    name: "Portable Rechargeable Mini Fan",
    brand: "BreezeGo",
    category: "Gadgets & Electronics",
    price: 529,
    oldPrice: 999,
    rating: 4.3,
    reviewCount: 920,
    tag: "Today's Deal",
    isDeal: true,
    dealNote: "47% OFF · Hot Pick",
    emoji: "🌀",
    image: "assets/products/minifan.svg",
    description: "Handy clip-on and desk mini fan useful for travel, study tables, and power cuts.",
    features: [
      "3-speed airflow adjustment",
      "USB rechargeable battery",
      "Foldable stand & clip design"
    ],
    pros: [
      "Easy to carry in a college or travel bag",
      "Works on desk or clipped to a shelf"
    ],
    cons: [
      "Max speed drains battery faster",
      "Best for close personal cooling only"
    ],
    platforms: { amazon: true, flipkart: true, meesho: true },
    primaryPlatform: "meesho",
    amazon: "",
    amazonPrice: 549,
    flipkart: "",
    flipkartPrice: 579,
    meesho: "",
    meeshoPrice: 529,
    video: ""
  },
  {
    id: "demo-3",
    name: "Flexible LED Study Desk Lamp",
    brand: "GlowDesk",
    category: "Home & Kitchen",
    price: 429,
    oldPrice: 899,
    rating: 4.5,
    reviewCount: 2150,
    tag: "Under ₹499",
    isDeal: true,
    dealNote: "52% OFF · Student Pick",
    emoji: "💡",
    image: "assets/products/desklamp.svg",
    description: "Bendable 180° rechargeable desk lamp for reading, studying, and filming tabletop clips.",
    features: [
      "3 brightness touch dimmer levels",
      "360° flexible neck positioning",
      "Eye-friendly diffused LED light"
    ],
    pros: [
      "Takes very little table space",
      "Useful during night study or power cuts"
    ],
    cons: [
      "Light brightness is suited for one desk only",
      "Needs frequent charging on highest mode"
    ],
    platforms: { amazon: true, flipkart: true, meesho: true },
    primaryPlatform: "meesho",
    amazon: "",
    amazonPrice: 449,
    flipkart: "",
    flipkartPrice: 469,
    meesho: "",
    meeshoPrice: 429,
    video: ""
  },
  {
    id: "demo-4",
    name: "Foldable Aluminum Mobile Stand",
    brand: "DeskPro",
    category: "Mobiles & Accessories",
    price: 279,
    oldPrice: 599,
    rating: 4.6,
    reviewCount: 3420,
    tag: "Bestseller",
    isDeal: true,
    dealNote: "53% OFF · Desk Must-Have",
    emoji: "📱",
    image: "assets/products/mobilestand.svg",
    description: "Sturdy angle-adjustable phone stand for video calls, reels watching, and desk setups.",
    features: [
      "Anti-slip silicone base and cradle pads",
      "Adjustable viewing height and tilt",
      "Charging cable cutout slot"
    ],
    pros: [
      "Folds flat to fit in any pouch",
      "Holds most smartphones steadily"
    ],
    cons: [
      "Not meant for heavy full-size tablets",
      "Hinge is stiff initially"
    ],
    platforms: { amazon: true, flipkart: true, meesho: true },
    primaryPlatform: "meesho",
    amazon: "",
    amazonPrice: 299,
    flipkart: "",
    flipkartPrice: 319,
    meesho: "",
    meeshoPrice: 279,
    video: ""
  },
  {
    id: "demo-5",
    name: "Braided 65W Fast Charging Cable",
    brand: "VoltWire",
    category: "Mobiles & Accessories",
    price: 349,
    oldPrice: 699,
    rating: 4.4,
    reviewCount: 1890,
    tag: "Essential",
    isDeal: false,
    dealNote: "",
    emoji: "🔌",
    image: "assets/products/cable.svg",
    description: "Tangle-free nylon braided USB-C cable built for everyday phone and powerbank charging.",
    features: [
      "Durable nylon braided exterior",
      "Supports fast charging & data sync",
      "1.5m comfortable reach length"
    ],
    pros: [
      "Lasts longer than basic PVC cables",
      "Good everyday spare cable"
    ],
    cons: [
      "Fast charging speed depends on your adapter",
      "Slightly thicker to coil into tiny pockets"
    ],
    platforms: { amazon: true, flipkart: true, meesho: false },
    primaryPlatform: "amazon",
    amazon: "",
    amazonPrice: 349,
    flipkart: "",
    flipkartPrice: 369,
    meesho: "",
    meeshoPrice: "",
    video: ""
  },
  {
    id: "demo-6",
    name: "Everyday Minimalist Backpack",
    brand: "UrbanCarry",
    category: "Fashion",
    price: 669,
    oldPrice: 1299,
    rating: 4.2,
    reviewCount: 760,
    tag: "Popular",
    isDeal: false,
    dealNote: "",
    emoji: "🎒",
    image: "assets/products/backpack.svg",
    description: "Water-resistant daily backpack with a padded sleeve for college, commute, and short trips.",
    features: [
      "Padded compartment fits up to 15.6-inch laptops",
      "Side bottle pocket + front quick zip",
      "Lightweight water-repellent fabric"
    ],
    pros: [
      "Clean look for college or office",
      "Affordable everyday option"
    ],
    cons: [
      "Not waterproof in heavy rain without a cover",
      "Limited internal organizer pockets"
    ],
    platforms: { amazon: true, flipkart: true, meesho: true },
    primaryPlatform: "meesho",
    amazon: "",
    amazonPrice: 749,
    flipkart: "",
    flipkartPrice: 699,
    meesho: "",
    meeshoPrice: 669,
    video: ""
  },
  {
    id: "demo-7",
    name: "Airtight Kitchen Storage Container Set",
    brand: "PantryNeat",
    category: "Home & Kitchen",
    price: 379,
    oldPrice: 799,
    rating: 4.5,
    reviewCount: 1640,
    tag: "Home Pick",
    isDeal: false,
    dealNote: "",
    emoji: "🍱",
    image: "assets/products/kitchenset.svg",
    description: "Stackable BPA-free kitchen jars for pulses, snacks, and dry pantry organization.",
    features: [
      "Clear body to check contents easily",
      "Stackable space-saving lids",
      "Food-grade BPA-free plastic"
    ],
    pros: [
      "Keeps kitchen shelves neat and uniform",
      "Easy to wash and lightweight"
    ],
    cons: [
      "Check lid tightness for humid climates",
      "Not meant for microwave heating"
    ],
    platforms: { amazon: true, flipkart: true, meesho: true },
    primaryPlatform: "meesho",
    amazon: "",
    amazonPrice: 429,
    flipkart: "",
    flipkartPrice: 399,
    meesho: "",
    meeshoPrice: 379,
    video: ""
  },
  {
    id: "demo-8",
    name: "BT Calling Smart Watch",
    brand: "PulseFit",
    category: "Gadgets & Electronics",
    price: 1299,
    oldPrice: 2499,
    rating: 4.1,
    reviewCount: 2980,
    tag: "Best Value",
    isDeal: false,
    dealNote: "",
    emoji: "⌚",
    image: "assets/products/smartwatch.svg",
    description: "Large-display budget smartwatch with Bluetooth calling, notifications, and step tracking.",
    features: [
      "1.83-inch bright display with custom watch faces",
      "Bluetooth calling & notification alerts",
      "Multiple sports and step modes"
    ],
    pros: [
      "Good screen visibility for the price",
      "Useful quick notifications on the wrist"
    ],
    cons: [
      "Health sensors are for general fitness reference only",
      "Calling mode reduces battery backup"
    ],
    platforms: { amazon: true, flipkart: true, meesho: false },
    primaryPlatform: "amazon",
    amazon: "",
    amazonPrice: 1299,
    flipkart: "",
    flipkartPrice: 1349,
    meesho: "",
    meeshoPrice: "",
    video: ""
  }
];

const starterChannels = {
  instagram: "",
  youtube: "",
  telegram: ""
};

const APP_CONFIG = window.BUYNEW_CONFIG || {};

let backendState = {
  mode: "local",
  hasAdmin: false,
  authenticated: false,
  adminEmail: "",
  supaToken: ""
};

let products = loadJsonLocal(STORAGE_KEY, starterProducts.map((p) => ({ ...p })));
let channels = { ...starterChannels, ...loadJsonLocal(CHANNELS_KEY, {}) };
let wishlist = loadJsonLocal(WISH_KEY, []);
let cart = loadJsonLocal(CART_KEY, []); // [{ id, app }]
let compareList = loadJsonLocal(COMPARE_KEY, []); // [id]
let recentIds = loadJsonLocal(RECENT_KEY, []); // [id]
let userPincode = localStorage.getItem(PINCODE_KEY) || "";

let activeCategory = "All";
let activePlatform = "All";
let activeBudget = "all";
let activeMinRating = 0;
let activeMinDiscount = 0;
let dealsOnly = false;
let currentSlide = 0;
let slideTimer;
let toastTimer;

// ---------------- Storage & Backend Adapter ----------------

function loadJsonLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function saveLocalProducts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}
function saveLocalChannels() {
  localStorage.setItem(CHANNELS_KEY, JSON.stringify(channels));
}
function saveWishlist() {
  localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
}
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}
function saveCompare() {
  localStorage.setItem(COMPARE_KEY, JSON.stringify(compareList));
}
function saveRecent() {
  localStorage.setItem(RECENT_KEY, JSON.stringify(recentIds));
}

function isSupabaseConfigured() {
  const url = APP_CONFIG.SUPABASE_URL || APP_CONFIG.url;
  const key = APP_CONFIG.SUPABASE_ANON_KEY || APP_CONFIG.anonKey;
  return Boolean(url && key && /^https?:\/\//i.test(url));
}

function supaBaseUrl() {
  return (APP_CONFIG.SUPABASE_URL || APP_CONFIG.url || "").replace(/\/+$/, "");
}

function supaAnonKey() {
  return APP_CONFIG.SUPABASE_ANON_KEY || APP_CONFIG.anonKey || "";
}

function mapSupabaseRowToProduct(row) {
  return {
    id: row.id,
    name: row.name,
    brand: row.brand || "Curated Pick",
    category: row.category || "Gadgets & Electronics",
    price: row.price ?? "",
    oldPrice: row.old_price ?? "",
    rating: row.rating ?? 4.4,
    reviewCount: row.review_count ?? 120,
    tag: row.tag || "Featured",
    isDeal: Boolean(row.is_deal),
    dealNote: row.deal_note || "",
    emoji: row.emoji || "✦",
    image: row.image || "",
    description: row.description || "",
    features: Array.isArray(row.features) ? row.features : [],
    pros: Array.isArray(row.pros) ? row.pros : [],
    cons: Array.isArray(row.cons) ? row.cons : [],
    platforms: row.platforms || { amazon: true, flipkart: true, meesho: false },
    primaryPlatform: row.primary_platform || "auto",
    amazon: row.amazon || "",
    amazonPrice: row.amazon_price ?? "",
    flipkart: row.flipkart || "",
    flipkartPrice: row.flipkart_price ?? "",
    meesho: row.meesho || "",
    meeshoPrice: row.meesho_price ?? "",
    video: row.video || ""
  };
}

function mapProductToSupabaseRow(p) {
  const numOrNull = (val) => (val === "" || val == null ? null : Number(val));
  return {
    id: p.id,
    name: p.name,
    brand: p.brand || "Curated Pick",
    category: p.category,
    price: numOrNull(p.price),
    old_price: numOrNull(p.oldPrice),
    rating: numOrNull(p.rating) ?? 4.4,
    review_count: numOrNull(p.reviewCount) ?? 120,
    tag: p.tag || "Featured",
    is_deal: Boolean(p.isDeal),
    deal_note: p.dealNote || "",
    emoji: p.emoji || "✦",
    image: p.image || "",
    description: p.description || "",
    features: splitLines(p.features),
    pros: splitLines(p.pros),
    cons: splitLines(p.cons),
    platforms: p.platforms || { amazon: true, flipkart: true, meesho: false },
    primary_platform: p.primaryPlatform || "auto",
    amazon: p.amazon || "",
    amazon_price: numOrNull(p.amazonPrice),
    flipkart: p.flipkart || "",
    flipkart_price: numOrNull(p.flipkartPrice),
    meesho: p.meesho || "",
    meesho_price: numOrNull(p.meeshoPrice),
    video: p.video || "",
    updated_at: new Date().toISOString()
  };
}

function loadSupabaseSession() {
  try {
    const raw = JSON.parse(localStorage.getItem(SUPA_SESSION_KEY) || "null");
    if (!raw || !raw.access_token || Date.now() > (raw.expires_at || 0)) {
      localStorage.removeItem(SUPA_SESSION_KEY);
      return null;
    }
    return raw;
  } catch {
    return null;
  }
}

async function initBackend() {
  if (isSupabaseConfigured()) {
    backendState.mode = "supabase";
    backendState.hasAdmin = true;
    const sess = loadSupabaseSession();
    if (sess) {
      backendState.authenticated = true;
      backendState.adminEmail = sess.email || "";
      backendState.supaToken = sess.access_token;
    }
    await fetchSupabaseCatalog();
    updateBackendUi();
    renderAll();
    return;
  }

  if (window.location.protocol.startsWith("http")) {
    try {
      const res = await fetch("/api/health", { credentials: "same-origin" });
      if (res.ok) {
        const info = await res.json();
        if (info && info.ok && info.mode === "node") {
          backendState.mode = "node";
          backendState.hasAdmin = Boolean(info.hasAdmin);
          backendState.authenticated = Boolean(info.authenticated);
          backendState.adminEmail = info.adminEmail || "";
          await fetchNodeCatalog();
          updateBackendUi();
          renderAll();
          return;
        }
      }
    } catch {
      // Fall back to local preview mode
    }
  }

  const isLocalHost =
    window.location.protocol === "file:" ||
    ["localhost", "127.0.0.1", "::1", "[::1]"].includes(window.location.hostname || "");
  backendState.mode = "local";
  backendState.authenticated = isLocalHost || Boolean(APP_CONFIG.ALLOW_PUBLIC_LOCAL_DEMO);
  updateBackendUi();
  renderAll();
}

async function fetchNodeCatalog() {
  const res = await fetch("/api/catalog", { credentials: "same-origin" });
  if (!res.ok) return;
  const data = await res.json();
  if (Array.isArray(data.products)) products = data.products;
  if (data.channels) channels = { ...starterChannels, ...data.channels };
}

async function fetchSupabaseCatalog() {
  const base = supaBaseUrl();
  const key = supaAnonKey();
  const headers = { apikey: key, Authorization: `Bearer ${key}` };
  try {
    const [prodRes, setRes] = await Promise.all([
      fetch(`${base}/rest/v1/products?select=*&order=created_at.desc`, { headers }),
      fetch(`${base}/rest/v1/site_settings?key=eq.channels&select=value`, { headers })
    ]);
    if (prodRes.ok) {
      const rows = await prodRes.json();
      if (Array.isArray(rows) && rows.length > 0) {
        products = rows.map(mapSupabaseRowToProduct);
      }
    }
    if (setRes.ok) {
      const sRows = await setRes.json();
      if (Array.isArray(sRows) && sRows[0]?.value) {
        channels = { ...starterChannels, ...sRows[0].value };
      }
    }
  } catch {
    toast("Could not reach Supabase; using cached products.");
  }
}

async function persistProduct(item) {
  if (backendState.mode === "node") {
    const res = await fetch("/api/products", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || "Failed to save product");
    }
    return;
  }

  if (backendState.mode === "supabase") {
    const res = await fetch(`${supaBaseUrl()}/rest/v1/products`, {
      method: "POST",
      headers: {
        apikey: supaAnonKey(),
        Authorization: `Bearer ${backendState.supaToken}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates"
      },
      body: JSON.stringify(mapProductToSupabaseRow(item))
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || "Supabase save failed. Verify admin allow-list.");
    }
    return;
  }

  saveLocalProducts();
}

async function removeProductRemote(id) {
  if (backendState.mode === "node") {
    const res = await fetch(`/api/products/${encodeURIComponent(id)}`, {
      method: "DELETE",
      credentials: "same-origin"
    });
    if (!res.ok) throw new Error("Failed to delete product");
    return;
  }

  if (backendState.mode === "supabase") {
    const res = await fetch(`${supaBaseUrl()}/rest/v1/products?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: {
        apikey: supaAnonKey(),
        Authorization: `Bearer ${backendState.supaToken}`
      }
    });
    if (!res.ok) throw new Error("Supabase delete failed");
    return;
  }

  saveLocalProducts();
}

async function persistBulkProducts(nextProducts, nextChannels) {
  if (backendState.mode === "node") {
    const res = await fetch("/api/products/bulk", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ products: nextProducts, channels: nextChannels })
    });
    if (!res.ok) throw new Error("Bulk sync failed");
    return;
  }

  if (backendState.mode === "supabase") {
    const res = await fetch(`${supaBaseUrl()}/rest/v1/products`, {
      method: "POST",
      headers: {
        apikey: supaAnonKey(),
        Authorization: `Bearer ${backendState.supaToken}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates"
      },
      body: JSON.stringify(nextProducts.map(mapProductToSupabaseRow))
    });
    if (!res.ok) throw new Error("Supabase bulk import failed");
    if (nextChannels) await persistChannels(nextChannels);
    return;
  }

  saveLocalProducts();
  if (nextChannels) saveLocalChannels();
}

async function persistChannels(nextChannels) {
  if (backendState.mode === "node") {
    const res = await fetch("/api/channels", {
      method: "PUT",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nextChannels)
    });
    if (!res.ok) throw new Error("Failed to save channels");
    return;
  }

  if (backendState.mode === "supabase") {
    const res = await fetch(`${supaBaseUrl()}/rest/v1/site_settings`, {
      method: "POST",
      headers: {
        apikey: supaAnonKey(),
        Authorization: `Bearer ${backendState.supaToken}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates"
      },
      body: JSON.stringify({ key: "channels", value: nextChannels, updated_at: new Date().toISOString() })
    });
    if (!res.ok) throw new Error("Failed to save channels in Supabase");
    return;
  }

  saveLocalChannels();
}

function updateBackendUi() {
  const syncBadge = document.getElementById("syncBadge");
  const modePill = document.getElementById("backendModePill");
  const banner = document.getElementById("adminModeBanner");
  const authGate = document.getElementById("adminAuthGate");
  const body = document.getElementById("adminWorkspaceBody");
  const logoutBtn = document.getElementById("adminLogoutBtn");

  if (backendState.mode === "supabase") {
    syncBadge.textContent = "Cloud DB Live";
    syncBadge.classList.add("live");
    modePill.textContent = "SUPABASE CLOUD DB";
    modePill.classList.add("secure");
    banner.className = "admin-warning connected";
    banner.innerHTML = `<strong>Shared Cloud Database Active:</strong> Signed in as <code>${escapeHtml(backendState.adminEmail)}</code>.`;
  } else if (backendState.mode === "node") {
    syncBadge.textContent = "Shared DB Live";
    syncBadge.classList.add("live");
    modePill.textContent = "SHARED SERVER DB";
    modePill.classList.add("secure");
    banner.className = "admin-warning connected";
    banner.innerHTML = `<strong>Shared Server Database Active:</strong> Signed in as <code>${escapeHtml(backendState.adminEmail)}</code>. Changes save to <code>data/catalog.json</code>.`;
  } else {
    syncBadge.textContent = "Local Preview";
    syncBadge.classList.remove("live");
    modePill.textContent = "LOCAL PREVIEW MODE";
    modePill.classList.remove("secure");
    banner.className = "admin-warning";
    banner.innerHTML = `<strong>Local Browser Preview:</strong> Products save to this browser only. Run <code>node server.js</code> or configure Supabase in <code>config.js</code> for a shared database + secure login.`;
  }

  const publicLocalLocked = backendState.mode === "local" && !backendState.authenticated;
  const needsAuth = !backendState.authenticated;
  authGate.classList.toggle("hidden", !needsAuth);
  body.classList.toggle("hidden", needsAuth);
  logoutBtn.classList.toggle("hidden", backendState.mode === "local" || !backendState.authenticated);

  const authForm = document.getElementById("adminAuthForm");
  if (authForm) authForm.classList.toggle("hidden", publicLocalLocked);

  if (needsAuth) {
    const eyebrow = document.getElementById("authEyebrow");
    const heading = document.getElementById("authHeading");
    const desc = document.getElementById("authDescription");
    const submitBtn = document.getElementById("authSubmitBtn");

    if (publicLocalLocked) {
      eyebrow.textContent = "ADMIN DISABLED ON PUBLIC SITE";
      heading.textContent = "Connect Supabase before using public Admin";
      desc.textContent = "For security, local demo admin controls are disabled on public domains. Add your Supabase URL & anon key in config.js and follow supabase-schema.sql to enable secure Admin login.";
    } else if (backendState.mode === "node" && !backendState.hasAdmin) {
      eyebrow.textContent = "FIRST-TIME SETUP";
      heading.textContent = "Create your secure admin login";
      desc.textContent = "Create your admin email and password (min 8 chars) to protect store management.";
      submitBtn.textContent = "Create Admin Account ↗";
    } else {
      eyebrow.textContent = "SECURE ADMIN LOGIN";
      heading.textContent = "Sign in to manage products";
      desc.textContent = "Enter your admin email and password to manage the shared catalog.";
      submitBtn.textContent = "Sign in ↗";
    }
  }
}

// ---------------- Utility Helpers ----------------

function money(v) {
  if (v === "" || v == null || Number.isNaN(Number(v))) return "Check price";
  return "₹" + Number(v).toLocaleString("en-IN");
}

function safeUrl(url) {
  if (!url) return "";
  try {
    const u = new URL(url.trim());
    return ["http:", "https:"].includes(u.protocol) ? u.href : "";
  } catch {
    return "";
  }
}

function safeImageSrc(src) {
  if (!src) return "";
  const trimmed = src.trim();
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) return trimmed;
  if (/^assets\/[A-Za-z0-9/_.-]+\.(svg|png|jpe?g|webp)$/i.test(trimmed)) return trimmed;
  return safeUrl(trimmed);
}

function escapeHtml(str = "") {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function getDiscountPercent(price, oldPrice) {
  const p = Number(price);
  const o = Number(oldPrice);
  if (!p || !o || o <= p) return 0;
  return Math.round(((o - p) / o) * 100);
}

function getSavingsAmount(price, oldPrice) {
  const p = Number(price);
  const o = Number(oldPrice);
  if (!p || !o || o <= p) return 0;
  return o - p;
}

function productPlatforms(p) {
  const flags = p.platforms || {};
  return {
    Amazon: Boolean(flags.amazon || safeUrl(p.amazon)),
    Flipkart: Boolean(flags.flipkart || safeUrl(p.flipkart)),
    Meesho: Boolean(flags.meesho || safeUrl(p.meesho))
  };
}

function getConfiguredAppLinks(p) {
  const apps = [
    { key: "amazon", name: "Amazon", url: safeUrl(p.amazon), price: Number(p.amazonPrice) || Number(p.price) || 0 },
    { key: "flipkart", name: "Flipkart", url: safeUrl(p.flipkart), price: Number(p.flipkartPrice) || Number(p.price) || 0 },
    { key: "meesho", name: "Meesho", url: safeUrl(p.meesho), price: Number(p.meeshoPrice) || Number(p.price) || 0 }
  ];
  return apps.filter((a) => Boolean(a.url));
}

function getPrimaryBuyAction(p) {
  const configured = getConfiguredAppLinks(p);
  if (!configured.length) return null;
  if (p.primaryPlatform && p.primaryPlatform !== "auto") {
    const preferred = configured.find((a) => a.key === p.primaryPlatform);
    if (preferred) return preferred;
  }
  configured.sort((a, b) => (a.price || 999999) - (b.price || 999999));
  return configured[0];
}

function getLowestAppKey(p) {
  const entries = [
    { key: "amazon", available: productPlatforms(p).Amazon, price: Number(p.amazonPrice) || Number(p.price) || 999999 },
    { key: "flipkart", available: productPlatforms(p).Flipkart, price: Number(p.flipkartPrice) || Number(p.price) || 999999 },
    { key: "meesho", available: productPlatforms(p).Meesho, price: Number(p.meeshoPrice) || Number(p.price) || 999999 }
  ].filter((x) => x.available);
  if (!entries.length) return "";
  entries.sort((a, b) => a.price - b.price);
  return entries[0].key;
}

function productVisual(p, cls = "product-emoji") {
  const src = safeImageSrc(p.image);
  if (src) {
    return `<img src="${escapeHtml(src)}" alt="${escapeHtml(p.name)}" width="600" height="450" loading="lazy" decoding="async" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><span class="${cls}" style="display:none">${escapeHtml(p.emoji || "✦")}</span>`;
  }
  return `<span class="${cls}">${escapeHtml(p.emoji || "✦")}</span>`;
}

function splitLines(val) {
  if (Array.isArray(val)) return val.filter(Boolean);
  return String(val || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function deliveryNoteText() {
  if (userPincode) {
    return `Delivery to <strong>${escapeHtml(userPincode)}</strong>: Typically 2–5 days on Amazon/Flipkart, 4–7 days on Meesho (verify exact date & COD on seller page).`;
  }
  return `Set your pincode in the top bar to check typical delivery & COD notes before checkout.`;
}

// ---------------- Carousel ----------------

function goToSlide(index) {
  const slides = document.querySelectorAll(".promo-slide");
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  document.getElementById("promoTrack").style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll(".dot-btn").forEach((d, i) => d.classList.toggle("active", i === currentSlide));
}

function startCarouselAuto() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
}

// ---------------- Card & Marketplace Renderers ----------------

function buildProductCardHtml(p, isDealCard = false) {
  const plats = productPlatforms(p);
  const configuredLinks = getConfiguredAppLinks(p);
  const primaryBuy = getPrimaryBuyAction(p);
  const discount = getDiscountPercent(p.price, p.oldPrice);
  const savings = getSavingsAmount(p.price, p.oldPrice);
  const isSaved = wishlist.includes(p.id);
  const isCompared = compareList.includes(p.id);
  const ratingVal = Number(p.rating) || 4.4;
  const revCount = Number(p.reviewCount) || 120;

  const badgeHtml = ["Amazon", "Flipkart", "Meesho"]
    .filter((name) => plats[name])
    .map((name) => {
      const appPrice = p[name.toLowerCase() + "Price"];
      return `<span class="mini-platform ${name.toLowerCase()}">${name}${appPrice ? " · " + money(appPrice) : ""}</span>`;
    })
    .join("");

  const quickCheckoutHtml = configuredLinks.length
    ? `<div class="quick-checkout-links">
        ${configuredLinks
          .map(
            (a) =>
              `<a class="quick-app-link ${a.key}" href="${escapeHtml(a.url)}" target="_blank" rel="nofollow sponsored noopener">${a.name} ↗</a>`
          )
          .join("")}
      </div>`
    : "";

  const buyNowHtml = primaryBuy
    ? `<a class="mini-button buy-direct" href="${escapeHtml(primaryBuy.url)}" target="_blank" rel="nofollow sponsored noopener">Buy Now ↗</a>`
    : `<button class="mini-button primary" type="button" data-buy="${escapeHtml(p.id)}">Buy Now ↗</button>`;

  return `
    <article class="${isDealCard ? "deal-card" : "product-card"}">
      ${
        isDealCard
          ? `<div class="deal-banner"><span>🔥 DEAL OF THE DAY</span><span>${escapeHtml(p.dealNote || (discount ? discount + "% OFF" : "Limited Deal"))}</span></div>`
          : ""
      }
      <div class="product-image" data-view="${escapeHtml(p.id)}">
        ${productVisual(p)}
        <span class="product-tag">${escapeHtml(p.tag || "Featured")}</span>
        ${discount > 0 ? `<span class="discount-badge">${discount}% OFF</span>` : ""}
        <div class="card-top-actions">
          <button class="card-icon-btn" type="button" data-share="${escapeHtml(p.id)}" aria-label="Share ${escapeHtml(p.name)}" title="Share deal">↗</button>
          <button class="card-icon-btn ${isSaved ? "saved" : ""}" type="button" data-wish="${escapeHtml(p.id)}" aria-label="Save ${escapeHtml(p.name)}" title="Save to wishlist">
            ${isSaved ? "♥" : "♡"}
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="card-brand-row">
          <span class="product-category">${escapeHtml(p.brand || p.category)}</span>
          <div>
            <span class="rating-pill">${ratingVal.toFixed(1)} ★</span>
            <span class="rating-count">(${revCount.toLocaleString("en-IN")})</span>
          </div>
        </div>
        <h3><a href="javascript:void(0)" data-view="${escapeHtml(p.id)}">${escapeHtml(p.name)}</a></h3>
        <p>${escapeHtml(p.description || "Curated find across shopping apps.")}</p>
        <div class="card-platforms">${badgeHtml || '<span class="mini-platform">Curated Pick</span>'}</div>
        <div class="price-line">
          <span class="price">${money(p.price)}</span>
          ${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ""}
          ${savings > 0 ? `<span class="savings-text">Save ${money(savings)}</span>` : ""}
        </div>
        ${quickCheckoutHtml}
        <div class="card-utility-row">
          <button class="compare-toggle ${isCompared ? "active" : ""}" type="button" data-compare="${escapeHtml(p.id)}">
            ${isCompared ? "✓ In Compare" : "⇄ Compare"}
          </button>
          <button class="plain-button" type="button" data-view="${escapeHtml(p.id)}">Reviews &amp; Specs</button>
        </div>
        <div class="product-actions">
          <button class="mini-button bag-btn" type="button" data-add-cart="${escapeHtml(p.id)}">Add to Bag</button>
          ${buyNowHtml}
        </div>
      </div>
    </article>
  `;
}

function renderDeals() {
  const dealItems = products.filter((p) => p.isDeal);
  const picks = dealItems.length
    ? dealItems.slice(0, 4)
    : [...products]
        .sort((a, b) => getDiscountPercent(b.price, b.oldPrice) - getDiscountPercent(a.price, a.oldPrice))
        .slice(0, 4);

  document.getElementById("dealsGrid").innerHTML = picks.map((p) => buildProductCardHtml(p, true)).join("");
}

function renderActiveFilterChips() {
  const chips = [];
  if (activeCategory !== "All") chips.push({ label: activeCategory, clear: () => (activeCategory = "All") });
  if (activePlatform !== "All") chips.push({ label: `App: ${activePlatform}`, clear: () => (activePlatform = "All") });
  if (activeBudget !== "all") chips.push({ label: `Under ₹${activeBudget}`, clear: () => (activeBudget = "all") });
  if (activeMinRating > 0) chips.push({ label: `${activeMinRating}★ & up`, clear: () => (activeMinRating = 0) });
  if (activeMinDiscount > 0) chips.push({ label: `${activeMinDiscount}%+ OFF`, clear: () => (activeMinDiscount = 0) });
  if (dealsOnly) chips.push({ label: "Today's Deals", clear: () => (dealsOnly = false) });

  const bar = document.getElementById("activeFiltersBar");
  if (!chips.length) {
    bar.classList.add("hidden");
    bar.innerHTML = "";
    return;
  }

  bar.classList.remove("hidden");
  bar.innerHTML = chips
    .map((c, idx) => `<button class="active-chip" type="button" data-clear-chip="${idx}">${escapeHtml(c.label)} ×</button>`)
    .join("");
  bar._clearCallbacks = chips.map((c) => c.clear);
}

function syncFilterButtons() {
  document.querySelectorAll("#sidebarCategoryList .side-choice").forEach((b) =>
    b.classList.toggle("active", b.dataset.category === activeCategory)
  );
  document.querySelectorAll("#platformFilters .side-choice").forEach((b) =>
    b.classList.toggle("active", b.dataset.platform === activePlatform)
  );
  document.querySelectorAll("#budgetFilters .side-choice").forEach((b) =>
    b.classList.toggle("active", b.dataset.budget === activeBudget)
  );
  document.querySelectorAll("#ratingFilters .side-choice").forEach((b) =>
    b.classList.toggle("active", Number(b.dataset.minRating) === activeMinRating)
  );
  document.querySelectorAll("#discountFilters .side-choice").forEach((b) =>
    b.classList.toggle("active", Number(b.dataset.minDiscount) === activeMinDiscount)
  );
  document.getElementById("dealsOnlyFilter").checked = dealsOnly;

  document.querySelectorAll("#topCategoryStrip .strip-cat").forEach((b) => {
    if (b.dataset.quickCat) b.classList.toggle("active", b.dataset.quickCat === activeCategory && !dealsOnly && activeBudget === "all");
    if (b.dataset.quickDeals) b.classList.toggle("active", dealsOnly);
    if (b.dataset.quickBudget) b.classList.toggle("active", activeBudget === b.dataset.quickBudget);
  });
}

function renderProducts() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const scope = document.getElementById("searchScopeSelect").value || "All";
  const sort = document.getElementById("sortSelect").value || "featured";

  const effectiveCategory = scope !== "All" && activeCategory === "All" ? scope : activeCategory;

  let list = products.filter((p) => {
    const catMatch = effectiveCategory === "All" || p.category === effectiveCategory;
    const plats = productPlatforms(p);
    const platMatch = activePlatform === "All" || plats[activePlatform];
    const priceNum = Number(p.price) || 0;
    const budgetMatch = activeBudget === "all" || (priceNum > 0 && priceNum <= Number(activeBudget));
    const ratingMatch = (Number(p.rating) || 4.4) >= activeMinRating;
    const discountMatch = getDiscountPercent(p.price, p.oldPrice) >= activeMinDiscount;
    const dealMatch = !dealsOnly || Boolean(p.isDeal);
    const haystack = `${p.name} ${p.brand || ""} ${p.category} ${p.description} ${p.tag || ""}`.toLowerCase();
    const searchMatch = !query || haystack.includes(query);
    return catMatch && platMatch && budgetMatch && ratingMatch && discountMatch && dealMatch && searchMatch;
  });

  if (sort === "low") {
    list.sort((a, b) => (Number(a.price) || 999999) - (Number(b.price) || 999999));
  } else if (sort === "high") {
    list.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
  } else if (sort === "rating") {
    list.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
  } else if (sort === "discount") {
    list.sort((a, b) => getDiscountPercent(b.price, b.oldPrice) - getDiscountPercent(a.price, a.oldPrice));
  }

  document.getElementById("productsHeading").textContent =
    effectiveCategory === "All" ? (dealsOnly ? "Today's Deals" : "All Curated Products") : effectiveCategory;
  document.getElementById("resultsMeta").textContent = `Showing ${list.length} of ${products.length} products`;

  syncFilterButtons();
  renderActiveFilterChips();

  document.getElementById("productGrid").innerHTML = list.map((p) => buildProductCardHtml(p, false)).join("");
  document.getElementById("emptyState").classList.toggle("hidden", list.length > 0);
}

function renderRecentlyViewed() {
  const sec = document.getElementById("recentlyViewedSection");
  const grid = document.getElementById("recentlyViewedGrid");
  const items = recentIds.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  if (!items.length) {
    sec.classList.add("hidden");
    return;
  }
  sec.classList.remove("hidden");
  grid.innerHTML = items
    .slice(0, 5)
    .map(
      (p) => `
      <div class="recent-card" data-view="${escapeHtml(p.id)}">
        ${productVisual(p, "")}
        <b>${escapeHtml(p.name)}</b>
        <small>${money(p.price)}</small>
      </div>
    `
    )
    .join("");
}

function getYoutubeId(url) {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtube\.com\/shorts\/|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  return match ? match[1] : "";
}

function renderVideos() {
  const withVideos = products.filter((p) => safeUrl(p.video));
  const el = document.getElementById("videoGrid");
  if (!withVideos.length) {
    el.innerHTML = `
      <div class="video-placeholder">
        <div class="play-circle">▶</div>
        <b>Product review videos coming soon</b>
        <small>Add YouTube Shorts, YouTube review links, or MP4 demos inside "Admin" and they will play right here with direct Buy Now buttons.</small>
      </div>
    `;
    return;
  }

  el.innerHTML = withVideos
    .map((p) => {
      const url = safeUrl(p.video);
      const ytId = getYoutubeId(url);
      return `
        <div class="video-card">
          ${
            ytId
              ? `<iframe src="https://www.youtube-nocookie.com/embed/${escapeHtml(ytId)}" title="${escapeHtml(p.name)} video" loading="lazy" allowfullscreen></iframe>`
              : `<video src="${escapeHtml(url)}" controls preload="metadata"></video>`
          }
          <div class="video-card-body">
            <div>
              <div class="video-caption">${escapeHtml(p.name)}</div>
              <div class="video-sub">${money(p.price)} · ${escapeHtml(p.category)}</div>
            </div>
            <button class="video-shop-btn" type="button" data-video-buy="${escapeHtml(p.id)}">Buy Now ↗</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderChannels() {
  const items = [
    {
      key: "instagram",
      title: "Instagram Reels",
      badge: "Daily Reels",
      desc: "Quick 30–60 second unboxings, Under ₹999 gadgets, and honest pros & limitations."
    },
    {
      key: "youtube",
      title: "YouTube Shorts",
      badge: "Video Demos",
      desc: "Side-by-side product comparisons, features walkthroughs, and buying guides."
    },
    {
      key: "telegram",
      title: "Telegram Deals Channel",
      badge: "Price Alerts",
      desc: "Fast deal drops and curated Amazon, Flipkart & Meesho links in one feed."
    }
  ];

  document.getElementById("channelsGrid").innerHTML = items
    .map((item) => {
      const href = safeUrl(channels[item.key]);
      return `
        <article class="channel-card">
          <div><span class="channel-badge">${item.badge}</span></div>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <div>
            ${
              href
                ? `<a class="button button-dark" href="${escapeHtml(href)}" target="_blank" rel="noopener">Open ${item.title} ↗</a>`
                : `<button class="button button-outline" type="button" data-open-channels="true">Add link in Admin</button>`
            }
          </div>
        </article>
      `;
    })
    .join("");
}

function renderHeaderCounters() {
  document.getElementById("wishlistCount").textContent = wishlist.length;
  document.getElementById("cartCount").textContent = cart.length;
  document.getElementById("compareCount").textContent = compareList.length;

  const mc = document.getElementById("mobileCartCount");
  if (mc) mc.textContent = cart.length;
  const mcomp = document.getElementById("mobileCompareCount");
  if (mcomp) mcomp.textContent = compareList.length;

  const tray = document.getElementById("compareTray");
  tray.classList.toggle("hidden", compareList.length === 0);
  document.getElementById("compareTrayText").textContent = `${compareList.length}/3 selected for comparison`;

  document.getElementById("pincodeDisplay").textContent = userPincode ? `${userPincode} (India)` : "India · Set Pincode";
}

function updateSeoSchema() {
  const el = document.getElementById("seoSchema");
  if (!el) return;
  const siteUrl = APP_CONFIG.SITE_URL || window.location.origin || "";
  const canonical = document.getElementById("canonicalLink");
  if (canonical && siteUrl && /^https?:\/\//i.test(siteUrl)) {
    canonical.href = siteUrl.replace(/\/+$/, "") + "/";
  }
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Buynew Original Products",
    url: siteUrl,
    itemListElement: products.slice(0, 12).map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: p.name,
        brand: { "@type": "Brand", name: p.brand || "Buynew Pick" },
        description: p.description,
        category: p.category,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: Number(p.rating) || 4.4,
          reviewCount: Number(p.reviewCount) || 120
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: Number(p.price) || 0,
          availability: "https://schema.org/InStock"
        }
      }
    }))
  };
  el.textContent = JSON.stringify(schema);
}

// ---------------- Product Detail, Bag, Compare & Wishlist Modals ----------------

function platformBuyRow(name, cssClass, url, specificPrice, fallbackPrice, isLowest) {
  const clean = safeUrl(url);
  const displayPrice = specificPrice ? money(specificPrice) : money(fallbackPrice);
  const lowestBadge = isLowest ? `<span class="lowest-tag">BEST PRICE</span>` : "";

  if (clean) {
    return `
      <div class="platform-buy-row">
        <div class="platform-buy-left">
          <span class="platform-chip ${cssClass}">${name}</span>
          <div>
            <strong>${displayPrice}${lowestBadge}</strong>
            <small>Direct checkout on ${name}</small>
          </div>
        </div>
        <a class="buy-btn ${cssClass}" href="${escapeHtml(clean)}" target="_blank" rel="nofollow sponsored noopener">
          Buy Now on ${name} ↗
        </a>
      </div>
    `;
  }
  return `
    <div class="platform-buy-row">
      <div class="platform-buy-left">
        <span class="platform-chip ${cssClass}">${name}</span>
        <div>
          <strong>${displayPrice}${lowestBadge}</strong>
          <small>Affiliate link not added yet</small>
        </div>
      </div>
      <button class="buy-btn pending" type="button" data-add-link-admin="true">Add Link in Admin</button>
    </div>
  `;
}

function showProduct(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;

  recentIds = [id, ...recentIds.filter((x) => x !== id)].slice(0, 6);
  saveRecent();
  renderRecentlyViewed();

  const plats = productPlatforms(p);
  const lowestKey = getLowestAppKey(p);
  const features = splitLines(p.features);
  const pros = splitLines(p.pros);
  const cons = splitLines(p.cons);
  const primaryBuy = getPrimaryBuyAction(p);
  const discount = getDiscountPercent(p.price, p.oldPrice);
  const savings = getSavingsAmount(p.price, p.oldPrice);
  const hasVideo = Boolean(safeUrl(p.video));

  const platformRows = [];
  if (plats.Amazon) platformRows.push(platformBuyRow("Amazon", "amazon", p.amazon, p.amazonPrice, p.price, lowestKey === "amazon"));
  if (plats.Flipkart) platformRows.push(platformBuyRow("Flipkart", "flipkart", p.flipkart, p.flipkartPrice, p.price, lowestKey === "flipkart"));
  if (plats.Meesho) platformRows.push(platformBuyRow("Meesho", "meesho", p.meesho, p.meeshoPrice, p.price, lowestKey === "meesho"));

  const similar = products.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 3);

  document.getElementById("productDetail").innerHTML = `
    <div class="detail-layout">
      <div class="detail-gallery-col">
        <div class="detail-image" id="detailMediaStage">${productVisual(p, "product-emoji")}</div>
        ${
          hasVideo
            ? `<div class="detail-gallery-tabs">
                <button class="mini-button primary" type="button" data-gallery-mode="photo" data-pid="${escapeHtml(p.id)}">Photo</button>
                <button class="mini-button" type="button" data-gallery-mode="video" data-pid="${escapeHtml(p.id)}">▶ Watch Video</button>
              </div>`
            : ""
        }
        <div class="detail-cta-stack">
          <button class="button button-dark" type="button" data-add-cart="${escapeHtml(p.id)}">🛒 Add to Bag</button>
          ${
            primaryBuy
              ? `<a class="button button-amber" href="${escapeHtml(primaryBuy.url)}" target="_blank" rel="nofollow sponsored noopener">Buy Now ↗</a>`
              : `<button class="button button-amber" type="button" data-compare="${escapeHtml(p.id)}">⇄ Add to Compare</button>`
          }
        </div>
      </div>

      <div class="detail-copy">
        <div class="detail-header-row">
          <span class="product-category">${escapeHtml(p.brand || p.category)} · ${escapeHtml(p.category)}</span>
          <button class="share-pill-btn" type="button" data-share="${escapeHtml(p.id)}">Share Deal ↗</button>
        </div>
        <h2 id="modalProductTitle">${escapeHtml(p.name)}</h2>
        <div class="detail-rating-row">
          <span class="rating-pill">${(Number(p.rating) || 4.4).toFixed(1)} ★</span>
          <span class="rating-count">${(Number(p.reviewCount) || 120).toLocaleString("en-IN")} ratings</span>
          <span class="assured-badge">✓ Buynew Verified Find</span>
        </div>

        <div class="price-line">
          <span class="price">${money(p.price)}</span>
          ${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ""}
          ${discount > 0 ? `<span class="savings-text">${discount}% OFF (Save ${money(savings)})</span>` : ""}
        </div>

        <div class="detail-delivery-note">🚚 ${deliveryNoteText()}</div>
        <p>${escapeHtml(p.description || "Check product specifications and buyer reviews before ordering.")}</p>

        <div class="review-blocks">
          ${
            features.length
              ? `<div class="review-box">
                  <h4>Key Highlights</h4>
                  <ul>${features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
                </div>`
              : ""
          }
          ${
            pros.length || cons.length
              ? `<div class="pros-cons-grid">
                  <div class="review-box pros">
                    <h4>Advantages</h4>
                    <ul>${(pros.length ? pros : ["Practical daily utility"]).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
                  </div>
                  <div class="review-box cons">
                    <h4>Limitations</h4>
                    <ul>${(cons.length ? cons : ["Verify seller reviews on app"]).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
                  </div>
                </div>`
              : ""
          }
        </div>

        <div class="platform-compare-box">
          <h4>Compare &amp; Buy on Official Apps</h4>
          <div class="platform-buy-list">
            ${platformRows.length ? platformRows.join("") : `<p class="modal-disclosure">No marketplace links enabled yet.</p>`}
          </div>
          <p class="modal-disclosure">
            Affiliate Disclosure: Qualifying purchases may earn Buynew Original Products a commission at no extra cost to you.
          </p>
        </div>
      </div>
    </div>
    ${
      similar.length
        ? `<div class="similar-section">
            <h4>Similar Products You May Like</h4>
            <div class="similar-grid">
              ${similar
                .map(
                  (s) => `
                  <div class="similar-card" data-view="${escapeHtml(s.id)}">
                    ${productVisual(s, "")}
                    <b>${escapeHtml(s.name)}</b>
                    <small>${money(s.price)}</small>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>`
        : ""
    }
  `;

  document.getElementById("productModal").classList.remove("hidden");
}

function addToCart(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  if (cart.some((item) => item.id === id)) {
    toast("Already in your Shopping Bag!");
    return;
  }
  const lowest = getLowestAppKey(p) || "amazon";
  cart.push({ id, app: lowest });
  saveCart();
  renderHeaderCounters();
  toast("Added to your Checkout Bag!");
}

function renderCartModal() {
  const itemsEl = document.getElementById("cartItems");
  const summaryEl = document.getElementById("cartSummary");
  const validCart = cart
    .map((entry) => ({ entry, p: products.find((x) => x.id === entry.id) }))
    .filter((x) => Boolean(x.p));

  if (!validCart.length) {
    itemsEl.innerHTML = `
      <div class="empty-state">
        <strong>Your Checkout Bag is empty.</strong>
        <p>Tap "Add to Bag" on any product to compare apps and check out together.</p>
      </div>
    `;
    summaryEl.classList.add("hidden");
    return;
  }

  let total = 0;
  let totalMrp = 0;

  itemsEl.innerHTML = validCart
    .map(({ entry, p }) => {
      const plats = productPlatforms(p);
      const chosenPrice = Number(p[entry.app + "Price"]) || Number(p.price) || 0;
      const mrp = Number(p.oldPrice) || chosenPrice;
      total += chosenPrice;
      totalMrp += mrp;

      const appUrl = safeUrl(p[entry.app]);
      const appOptions = ["amazon", "flipkart", "meesho"]
        .filter((k) => plats[k[0].toUpperCase() + k.slice(1)])
        .map((k) => `<option value="${k}" ${entry.app === k ? "selected" : ""}>${k[0].toUpperCase() + k.slice(1)} (${money(p[k + "Price"] || p.price)})</option>`)
        .join("");

      return `
        <div class="cart-row">
          <div class="wish-thumb">${productVisual(p, "")}</div>
          <div class="wish-info">
            <b>${escapeHtml(p.name)}</b>
            <small>${money(chosenPrice)} · ${escapeHtml(p.category)}</small>
            <div style="margin-top:6px">
              <select data-cart-app="${escapeHtml(p.id)}" aria-label="Select app for ${escapeHtml(p.name)}">
                ${appOptions}
              </select>
            </div>
          </div>
          ${
            appUrl
              ? `<a class="buy-btn ${entry.app}" href="${escapeHtml(appUrl)}" target="_blank" rel="nofollow sponsored noopener">Buy ↗</a>`
              : `<button class="mini-button" type="button" data-cart-view="${escapeHtml(p.id)}">Details</button>`
          }
          <button class="mini-button" type="button" data-cart-remove="${escapeHtml(p.id)}">Remove</button>
        </div>
      `;
    })
    .join("");

  const saved = Math.max(0, totalMrp - total);
  summaryEl.classList.remove("hidden");
  summaryEl.innerHTML = `
    <div class="summary-row"><span>Items (${validCart.length})</span><span>${money(totalMrp)}</span></div>
    <div class="summary-row"><span>Estimated Savings</span><span class="savings-text">- ${money(saved)}</span></div>
    <div class="summary-row total"><span>Estimated Total</span><span>${money(total)}</span></div>
    <p class="modal-disclosure">Tap "Buy ↗" next to each item to complete your order safely on Amazon, Flipkart, or Meesho.</p>
  `;
}

function toggleCompare(id) {
  if (compareList.includes(id)) {
    compareList = compareList.filter((x) => x !== id);
    toast("Removed from comparison");
  } else {
    if (compareList.length >= 3) {
      toast("You can compare up to 3 products at once.");
      return;
    }
    compareList.push(id);
    toast("Added to comparison!");
  }
  saveCompare();
  renderHeaderCounters();
  renderDeals();
  renderProducts();
}

function renderCompareModal() {
  const el = document.getElementById("compareContent");
  const items = compareList.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  if (!items.length) {
    el.innerHTML = `
      <div class="empty-state">
        <strong>No products selected to compare.</strong>
        <p>Tap "⇄ Compare" on up to 3 products to see prices, ratings, features, and pros side by side.</p>
      </div>
    `;
    return;
  }

  el.innerHTML = `
    <div class="compare-table-wrap">
      <table class="compare-table">
        <tr>
          <th>Product</th>
          ${items
            .map(
              (p) => `
              <td>
                <div class="compare-head-card">
                  ${productVisual(p, "")}
                  <strong>${escapeHtml(p.name)}</strong>
                  <button class="plain-button" type="button" data-compare-remove="${escapeHtml(p.id)}">Remove</button>
                </div>
              </td>
            `
            )
            .join("")}
        </tr>
        <tr>
          <th>Price</th>
          ${items.map((p) => `<td><strong>${money(p.price)}</strong> ${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ""}</td>`).join("")}
        </tr>
        <tr>
          <th>Rating</th>
          ${items.map((p) => `<td><span class="rating-pill">${(Number(p.rating) || 4.4).toFixed(1)} ★</span> (${Number(p.reviewCount) || 120})</td>`).join("")}
        </tr>
        <tr>
          <th>Available Apps</th>
          ${items
            .map((p) => {
              const plats = productPlatforms(p);
              return `<td>${["Amazon", "Flipkart", "Meesho"].filter((n) => plats[n]).join(", ")}</td>`;
            })
            .join("")}
        </tr>
        <tr>
          <th>Key Features</th>
          ${items.map((p) => `<td><ul>${splitLines(p.features).map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul></td>`).join("")}
        </tr>
        <tr>
          <th>Pros &amp; Cons</th>
          ${items
            .map(
              (p) => `
              <td>
                <strong>Pros:</strong> ${escapeHtml(splitLines(p.pros).join("; ") || "Practical utility")}<br>
                <strong>Cons:</strong> ${escapeHtml(splitLines(p.cons).join("; ") || "Check seller rating")}
              </td>
            `
            )
            .join("")}
        </tr>
        <tr>
          <th>Checkout</th>
          ${items
            .map((p) => {
              const primary = getPrimaryBuyAction(p);
              return `<td>${
                primary
                  ? `<a class="buy-btn ${primary.key}" href="${escapeHtml(primary.url)}" target="_blank" rel="nofollow sponsored noopener">Buy on ${primary.name} ↗</a>`
                  : `<button class="mini-button primary" type="button" data-compare-view="${escapeHtml(p.id)}">View Links</button>`
              }</td>`;
            })
            .join("")}
        </tr>
      </table>
    </div>
  `;
}

function renderWishlistModal() {
  const container = document.getElementById("wishlistItems");
  const savedItems = products.filter((p) => wishlist.includes(p.id));
  if (!savedItems.length) {
    container.innerHTML = `
      <div class="empty-state">
        <strong>Your saved list is empty.</strong>
        <p>Tap the ♡ icon on any product card to save finds for later.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = savedItems
    .map(
      (p) => `
      <div class="wish-row">
        <div class="wish-thumb">${productVisual(p, "")}</div>
        <div class="wish-info">
          <b>${escapeHtml(p.name)}</b>
          <small>${escapeHtml(p.category)} · ${money(p.price)}</small>
        </div>
        <button class="mini-button bag-btn" type="button" data-add-cart="${escapeHtml(p.id)}">Add to Bag</button>
        <button class="mini-button" type="button" data-wish-view="${escapeHtml(p.id)}">Details</button>
        <button class="mini-button" type="button" data-wish-remove="${escapeHtml(p.id)}">Remove</button>
      </div>
    `
    )
    .join("");
}

async function shareProduct(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  const shareUrl = new URL(window.location.href);
  shareUrl.searchParams.set("product", p.id);
  const urlString = shareUrl.toString();
  const text = `Check out ${p.name} (${money(p.price)}) on Buynew Original Products!`;

  if (navigator.share) {
    try {
      await navigator.share({ title: p.name, text, url: urlString });
      return;
    } catch {
      // fallback to clipboard
    }
  }
  try {
    await navigator.clipboard.writeText(`${text} ${urlString}`);
    toast("Product link copied! Ready to share on WhatsApp or Telegram.");
  } catch {
    toast("Share URL ready in browser address bar.");
  }
}

// ---------------- Admin Management ----------------

function renderAdmin() {
  updateBackendUi();
  document.getElementById("statProducts").textContent = products.length;
  document.getElementById("statDeals").textContent = products.filter((p) => p.isDeal).length;
  document.getElementById("statAmazon").textContent = products.filter((p) => safeUrl(p.amazon)).length;
  document.getElementById("statFlipkart").textContent = products.filter((p) => safeUrl(p.flipkart)).length;
  document.getElementById("statMeesho").textContent = products.filter((p) => safeUrl(p.meesho)).length;

  document.getElementById("cInstagram").value = channels.instagram || "";
  document.getElementById("cYoutube").value = channels.youtube || "";
  document.getElementById("cTelegram").value = channels.telegram || "";

  document.getElementById("adminProductList").innerHTML =
    products
      .map((p) => {
        const plats = productPlatforms(p);
        const platText = ["Amazon", "Flipkart", "Meesho"].filter((n) => plats[n]).join(", ") || "None";
        return `
          <div class="admin-row">
            <div class="admin-thumb">${productVisual(p, "")}</div>
            <div class="admin-row-info">
              <b>${p.isDeal ? "🔥 " : ""}${escapeHtml(p.name)}</b>
              <small>${escapeHtml(p.category)} · ${money(p.price)} · ★${Number(p.rating) || 4.4} · ${escapeHtml(platText)}</small>
            </div>
            <button type="button" data-edit="${escapeHtml(p.id)}">Edit</button>
            <button type="button" data-delete="${escapeHtml(p.id)}">Delete</button>
          </div>
        `;
      })
      .join("") || "<p>No products yet.</p>";
}

function switchAdminTab(tabId) {
  document.querySelectorAll(".admin-tab").forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === tabId));
  document.querySelectorAll(".admin-panel").forEach((panel) => panel.classList.toggle("hidden", panel.id !== tabId));
}

function resetForm() {
  document.getElementById("productForm").reset();
  document.getElementById("editId").value = "";
  document.getElementById("chkAmazon").checked = true;
  document.getElementById("chkFlipkart").checked = true;
  document.getElementById("chkMeesho").checked = false;
  document.getElementById("pIsDeal").checked = false;
  document.getElementById("pPrimaryPlatform").value = "auto";
  document.getElementById("formTitle").textContent = "Add a new product";
  document.getElementById("saveProduct").textContent = "Save product";
  document.getElementById("cancelEdit").classList.add("hidden");
}

function editProduct(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  const plats = productPlatforms(p);

  document.getElementById("editId").value = p.id;
  document.getElementById("pName").value = p.name;
  document.getElementById("pBrand").value = p.brand || "";
  document.getElementById("pCategory").value = p.category;
  document.getElementById("pTag").value = p.tag || "";
  document.getElementById("pPrice").value = p.price ?? "";
  document.getElementById("pOldPrice").value = p.oldPrice ?? "";
  document.getElementById("pRating").value = p.rating ?? 4.4;
  document.getElementById("pReviewCount").value = p.reviewCount ?? 120;
  document.getElementById("pPrimaryPlatform").value = p.primaryPlatform || "auto";
  document.getElementById("pIsDeal").checked = Boolean(p.isDeal);
  document.getElementById("pDealNote").value = p.dealNote || "";
  document.getElementById("pEmoji").value = p.emoji || "";
  document.getElementById("pImage").value = p.image || "";
  document.getElementById("pDescription").value = p.description || "";
  document.getElementById("pFeatures").value = splitLines(p.features).join("\n");
  document.getElementById("pPros").value = splitLines(p.pros).join("\n");
  document.getElementById("pCons").value = splitLines(p.cons).join("\n");

  document.getElementById("chkAmazon").checked = plats.Amazon;
  document.getElementById("pAmazon").value = p.amazon || "";
  document.getElementById("pAmazonPrice").value = p.amazonPrice ?? "";

  document.getElementById("chkFlipkart").checked = plats.Flipkart;
  document.getElementById("pFlipkart").value = p.flipkart || "";
  document.getElementById("pFlipkartPrice").value = p.flipkartPrice ?? "";

  document.getElementById("chkMeesho").checked = plats.Meesho;
  document.getElementById("pMeesho").value = p.meesho || "";
  document.getElementById("pMeeshoPrice").value = p.meeshoPrice ?? "";

  document.getElementById("pVideo").value = p.video || "";
  document.getElementById("formTitle").textContent = "Edit product";
  document.getElementById("saveProduct").textContent = "Update product";
  document.getElementById("cancelEdit").classList.remove("hidden");

  switchAdminTab("formTab");
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function openAdmin(tab = "formTab") {
  renderAdmin();
  switchAdminTab(tab);
  document.getElementById("adminModal").classList.remove("hidden");
}

function resetAllFilters() {
  activeCategory = "All";
  activePlatform = "All";
  activeBudget = "all";
  activeMinRating = 0;
  activeMinDiscount = 0;
  dealsOnly = false;
  document.getElementById("searchInput").value = "";
  document.getElementById("searchScopeSelect").value = "All";
  document.getElementById("sortSelect").value = "featured";
  renderProducts();
}

// ---------------- Event Wiring ----------------

document.getElementById("carouselPrev").addEventListener("click", () => { goToSlide(currentSlide - 1); startCarouselAuto(); });
document.getElementById("carouselNext").addEventListener("click", () => { goToSlide(currentSlide + 1); startCarouselAuto(); });
document.getElementById("carouselDots").addEventListener("click", (e) => {
  const b = e.target.closest("[data-slide]");
  if (b) { goToSlide(Number(b.dataset.slide)); startCarouselAuto(); }
});

document.getElementById("bannerUnder999Btn").addEventListener("click", () => {
  resetAllFilters();
  activeBudget = "999";
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("bannerHomeBtn").addEventListener("click", () => {
  resetAllFilters();
  activeCategory = "Home & Kitchen";
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("bannerCompareBtn").addEventListener("click", () => {
  renderCompareModal();
  document.getElementById("compareModal").classList.remove("hidden");
});

document.getElementById("viewAllDealsBtn").addEventListener("click", () => {
  resetAllFilters();
  dealsOnly = true;
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("topCategoryStrip").addEventListener("click", (e) => {
  const btn = e.target.closest("button.strip-cat");
  if (!btn) return;
  resetAllFilters();
  if (btn.dataset.quickCat) activeCategory = btn.dataset.quickCat;
  if (btn.dataset.quickDeals) dealsOnly = true;
  if (btn.dataset.quickBudget) activeBudget = btn.dataset.quickBudget;
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

// Mega Search & Autocomplete
const searchInputEl = document.getElementById("searchInput");
const suggestBox = document.getElementById("searchSuggestions");

function renderSuggestions() {
  const q = searchInputEl.value.trim().toLowerCase();
  const scope = document.getElementById("searchScopeSelect").value || "All";
  if (!q) {
    suggestBox.classList.add("hidden");
    return;
  }
  const matches = products
    .filter((p) => (scope === "All" || p.category === scope) && `${p.name} ${p.brand || ""} ${p.category}`.toLowerCase().includes(q))
    .slice(0, 6);
  if (!matches.length) {
    suggestBox.classList.add("hidden");
    return;
  }
  suggestBox.innerHTML = matches
    .map(
      (p) => `
      <button class="suggest-item" type="button" data-suggest-id="${escapeHtml(p.id)}">
        <span><strong>${escapeHtml(p.name)}</strong> <small>in ${escapeHtml(p.category)}</small></span>
        <span>${money(p.price)}</span>
      </button>
    `
    )
    .join("");
  suggestBox.classList.remove("hidden");
}

searchInputEl.addEventListener("input", () => { renderSuggestions(); renderProducts(); });
document.getElementById("searchScopeSelect").addEventListener("change", () => { renderSuggestions(); renderProducts(); });
document.getElementById("megaSearchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  suggestBox.classList.add("hidden");
  renderProducts();
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});
suggestBox.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-suggest-id]");
  if (!btn) return;
  suggestBox.classList.add("hidden");
  showProduct(btn.dataset.suggestId);
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".mega-search-wrap")) suggestBox.classList.add("hidden");
});

// Sidebar Filters
document.getElementById("sidebarCategoryList").addEventListener("click", (e) => {
  const b = e.target.closest("[data-category]");
  if (!b) return;
  activeCategory = b.dataset.category;
  renderProducts();
});
document.getElementById("platformFilters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-platform]");
  if (!b) return;
  activePlatform = b.dataset.platform;
  renderProducts();
});
document.getElementById("budgetFilters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-budget]");
  if (!b) return;
  activeBudget = b.dataset.budget;
  renderProducts();
});
document.getElementById("ratingFilters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-min-rating]");
  if (!b) return;
  activeMinRating = Number(b.dataset.minRating);
  renderProducts();
});
document.getElementById("discountFilters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-min-discount]");
  if (!b) return;
  activeMinDiscount = Number(b.dataset.minDiscount);
  renderProducts();
});
document.getElementById("dealsOnlyFilter").addEventListener("change", (e) => {
  dealsOnly = e.target.checked;
  renderProducts();
});
document.getElementById("sortSelect").addEventListener("change", renderProducts);
document.getElementById("clearFiltersBtn").addEventListener("click", resetAllFilters);
document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
document.getElementById("activeFiltersBar").addEventListener("click", (e) => {
  const chip = e.target.closest("[data-clear-chip]");
  if (!chip) return;
  const idx = Number(chip.dataset.clearChip);
  const cbs = document.getElementById("activeFiltersBar")._clearCallbacks || [];
  if (cbs[idx]) { cbs[idx](); renderProducts(); }
});

document.getElementById("openMobileFiltersBtn").addEventListener("click", () => {
  document.getElementById("filterSidebar").classList.add("open");
});
document.getElementById("closeMobileFiltersBtn").addEventListener("click", () => {
  document.getElementById("filterSidebar").classList.remove("open");
});

// Card & List Interactions
function handleCardContainerClick(e) {
  const shareBtn = e.target.closest("[data-share]");
  if (shareBtn) { shareProduct(shareBtn.dataset.share); return; }

  const wishBtn = e.target.closest("[data-wish]");
  if (wishBtn) {
    const id = wishBtn.dataset.wish;
    const adding = !wishlist.includes(id);
    wishlist = adding ? [...wishlist, id] : wishlist.filter((x) => x !== id);
    saveWishlist();
    renderHeaderCounters();
    renderDeals();
    renderProducts();
    toast(adding ? "Saved to wishlist" : "Removed from wishlist");
    return;
  }

  const compareBtn = e.target.closest("[data-compare]");
  if (compareBtn) { toggleCompare(compareBtn.dataset.compare); return; }

  const cartBtn = e.target.closest("[data-add-cart]");
  if (cartBtn) { addToCart(cartBtn.dataset.addCart); return; }

  const view = e.target.closest("[data-view]");
  if (view) { showProduct(view.dataset.view); return; }

  const buy = e.target.closest("[data-buy]");
  if (buy) { showProduct(buy.dataset.buy); }
}

document.getElementById("productGrid").addEventListener("click", handleCardContainerClick);
document.getElementById("dealsGrid").addEventListener("click", handleCardContainerClick);
document.getElementById("recentlyViewedGrid").addEventListener("click", (e) => {
  const card = e.target.closest("[data-view]");
  if (card) showProduct(card.dataset.view);
});
document.getElementById("clearHistoryBtn").addEventListener("click", () => {
  recentIds = [];
  saveRecent();
  renderRecentlyViewed();
});

// Product Modal Events
document.getElementById("productModal").addEventListener("click", (e) => {
  const shareBtn = e.target.closest("[data-share]");
  if (shareBtn) { shareProduct(shareBtn.dataset.share); return; }

  const cartBtn = e.target.closest("[data-add-cart]");
  if (cartBtn) { addToCart(cartBtn.dataset.addCart); return; }

  const compareBtn = e.target.closest("[data-compare]");
  if (compareBtn) { toggleCompare(compareBtn.dataset.compare); return; }

  const viewBtn = e.target.closest("[data-view]");
  if (viewBtn) { showProduct(viewBtn.dataset.view); return; }

  const galBtn = e.target.closest("[data-gallery-mode]");
  if (galBtn) {
    const p = products.find((x) => x.id === galBtn.dataset.pid);
    if (!p) return;
    const stage = document.getElementById("detailMediaStage");
    if (galBtn.dataset.galleryMode === "video") {
      const url = safeUrl(p.video);
      const ytId = getYoutubeId(url);
      stage.innerHTML = ytId
        ? `<iframe src="https://www.youtube-nocookie.com/embed/${escapeHtml(ytId)}" title="${escapeHtml(p.name)}" allowfullscreen></iframe>`
        : `<video src="${escapeHtml(url)}" controls autoplay></video>`;
    } else {
      stage.innerHTML = productVisual(p, "product-emoji");
    }
    return;
  }

  if (e.target.closest("[data-add-link-admin]")) {
    document.getElementById("productModal").classList.add("hidden");
    openAdmin("catalogTab");
  }
});

// Cart / Bag Modal
function openCartModal() { renderCartModal(); document.getElementById("cartModal").classList.remove("hidden"); }
document.getElementById("cartNavBtn").addEventListener("click", openCartModal);
document.getElementById("mobileCartBtn").addEventListener("click", openCartModal);
document.getElementById("cartItems").addEventListener("change", (e) => {
  const sel = e.target.closest("[data-cart-app]");
  if (!sel) return;
  const id = sel.dataset.cartApp;
  cart = cart.map((item) => (item.id === id ? { ...item, app: sel.value } : item));
  saveCart();
  renderCartModal();
});
document.getElementById("cartItems").addEventListener("click", (e) => {
  const rem = e.target.closest("[data-cart-remove]");
  if (rem) {
    cart = cart.filter((item) => item.id !== rem.dataset.cartRemove);
    saveCart();
    renderHeaderCounters();
    renderCartModal();
    return;
  }
  const view = e.target.closest("[data-cart-view]");
  if (view) {
    document.getElementById("cartModal").classList.add("hidden");
    showProduct(view.dataset.cartView);
  }
});

// Compare Modal
function openCompareModal() { renderCompareModal(); document.getElementById("compareModal").classList.remove("hidden"); }
document.getElementById("compareNavBtn").addEventListener("click", openCompareModal);
document.getElementById("openCompareNowBtn").addEventListener("click", openCompareModal);
document.getElementById("mobileCompareBtn").addEventListener("click", openCompareModal);
document.getElementById("clearCompareBtn").addEventListener("click", () => {
  compareList = [];
  saveCompare();
  renderHeaderCounters();
  renderDeals();
  renderProducts();
});
document.getElementById("compareContent").addEventListener("click", (e) => {
  const rem = e.target.closest("[data-compare-remove]");
  if (rem) {
    compareList = compareList.filter((id) => id !== rem.dataset.compareRemove);
    saveCompare();
    renderHeaderCounters();
    renderDeals();
    renderProducts();
    renderCompareModal();
    return;
  }
  const view = e.target.closest("[data-compare-view]");
  if (view) {
    document.getElementById("compareModal").classList.add("hidden");
    showProduct(view.dataset.compareView);
  }
});

// Pincode Modal
document.getElementById("pincodeBtn").addEventListener("click", () => {
  document.getElementById("pincodeInput").value = userPincode;
  document.getElementById("pincodeModal").classList.remove("hidden");
});
document.getElementById("pincodeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const val = document.getElementById("pincodeInput").value.trim();
  if (!/^[1-9][0-9]{5}$/.test(val)) {
    toast("Please enter a valid 6-digit Indian pincode.");
    return;
  }
  userPincode = val;
  localStorage.setItem(PINCODE_KEY, val);
  renderHeaderCounters();
  const resEl = document.getElementById("pincodeResult");
  resEl.innerHTML = `✓ Pincode <strong>${escapeHtml(val)}</strong> applied. ${deliveryNoteText()}`;
  resEl.classList.remove("hidden");
});

// Wishlist Modal
function openWishlistModal() { renderWishlistModal(); document.getElementById("wishlistModal").classList.remove("hidden"); }
document.getElementById("wishlistNav").addEventListener("click", openWishlistModal);
document.getElementById("wishlistItems").addEventListener("click", (e) => {
  const cartBtn = e.target.closest("[data-add-cart]");
  if (cartBtn) { addToCart(cartBtn.dataset.addCart); return; }
  const view = e.target.closest("[data-wish-view]");
  if (view) { document.getElementById("wishlistModal").classList.add("hidden"); showProduct(view.dataset.wishView); return; }
  const rem = e.target.closest("[data-wish-remove]");
  if (rem) {
    wishlist = wishlist.filter((id) => id !== rem.dataset.wishRemove);
    saveWishlist();
    renderHeaderCounters();
    renderWishlistModal();
    renderDeals();
    renderProducts();
  }
});

// Video & Channels
document.getElementById("videoGrid").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-video-buy]");
  if (btn) showProduct(btn.dataset.videoBuy);
});
document.getElementById("channelsGrid").addEventListener("click", (e) => {
  if (e.target.closest("[data-open-channels]")) openAdmin("channelsTab");
});

// Admin & Auth Listeners
document.getElementById("adminOpen").addEventListener("click", () => openAdmin("formTab"));
document.getElementById("mobileAdminBtn").addEventListener("click", () => openAdmin("formTab"));
document.querySelectorAll(".admin-tab").forEach((tab) => {
  tab.addEventListener("click", () => switchAdminTab(tab.dataset.tab));
});

document.getElementById("adminAuthForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const errEl = document.getElementById("authError");
  errEl.classList.add("hidden");
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;

  try {
    if (backendState.mode === "node") {
      const endpoint = backendState.hasAdmin ? "/api/auth/login" : "/api/auth/setup";
      const res = await fetch(endpoint, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Authentication failed");
      backendState.hasAdmin = true;
      backendState.authenticated = true;
      backendState.adminEmail = data.email;
      await fetchNodeCatalog();
      renderAll();
      renderAdmin();
      toast("Signed in to shared admin!");
      return;
    }

    if (backendState.mode === "supabase") {
      const res = await fetch(`${supaBaseUrl()}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers: { apikey: supaAnonKey(), "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok || !data.access_token) throw new Error(data.error_description || data.msg || "Invalid login");
      localStorage.setItem(
        SUPA_SESSION_KEY,
        JSON.stringify({
          access_token: data.access_token,
          email: data.user?.email || email,
          expires_at: Date.now() + (Number(data.expires_in) || 3600) * 1000
        })
      );
      backendState.authenticated = true;
      backendState.adminEmail = data.user?.email || email;
      backendState.supaToken = data.access_token;
      await fetchSupabaseCatalog();
      renderAll();
      renderAdmin();
      toast("Signed in via Supabase!");
    }
  } catch (err) {
    errEl.textContent = err.message || "Sign in failed";
    errEl.classList.remove("hidden");
  }
});

document.getElementById("adminLogoutBtn").addEventListener("click", async () => {
  if (backendState.mode === "node") await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
  if (backendState.mode === "supabase") localStorage.removeItem(SUPA_SESSION_KEY);
  backendState.authenticated = false;
  backendState.adminEmail = "";
  backendState.supaToken = "";
  renderAdmin();
  toast("Signed out");
});

document.getElementById("productForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById("editId").value;
  const existing = products.find((p) => p.id === id);

  let image = document.getElementById("pImage").value.trim() || existing?.image || "";
  const file = document.getElementById("pImageFile").files[0];
  if (file) {
    if (file.size > 900000) { toast("Please choose an image under 900 KB."); return; }
    image = await fileToDataUrl(file);
  }

  const amazonUrl = document.getElementById("pAmazon").value.trim();
  const flipkartUrl = document.getElementById("pFlipkart").value.trim();
  const meeshoUrl = document.getElementById("pMeesho").value.trim();

  const item = {
    id: id || "p-" + Date.now(),
    name: document.getElementById("pName").value.trim(),
    brand: document.getElementById("pBrand").value.trim() || "Curated Pick",
    category: document.getElementById("pCategory").value,
    price: document.getElementById("pPrice").value,
    oldPrice: document.getElementById("pOldPrice").value,
    rating: Number(document.getElementById("pRating").value) || 4.4,
    reviewCount: Number(document.getElementById("pReviewCount").value) || 120,
    tag: document.getElementById("pTag").value.trim() || "New Find",
    isDeal: document.getElementById("pIsDeal").checked,
    dealNote: document.getElementById("pDealNote").value.trim(),
    emoji: document.getElementById("pEmoji").value.trim() || existing?.emoji || "✦",
    description: document.getElementById("pDescription").value.trim(),
    features: splitLines(document.getElementById("pFeatures").value),
    pros: splitLines(document.getElementById("pPros").value),
    cons: splitLines(document.getElementById("pCons").value),
    platforms: {
      amazon: document.getElementById("chkAmazon").checked || Boolean(amazonUrl),
      flipkart: document.getElementById("chkFlipkart").checked || Boolean(flipkartUrl),
      meesho: document.getElementById("chkMeesho").checked || Boolean(meeshoUrl)
    },
    primaryPlatform: document.getElementById("pPrimaryPlatform").value || "auto",
    amazon: amazonUrl,
    amazonPrice: document.getElementById("pAmazonPrice").value,
    flipkart: flipkartUrl,
    flipkartPrice: document.getElementById("pFlipkartPrice").value,
    meesho: meeshoUrl,
    meeshoPrice: document.getElementById("pMeeshoPrice").value,
    image,
    video: document.getElementById("pVideo").value.trim()
  };

  if (existing) products = products.map((x) => (x.id === id ? item : x));
  else products.unshift(item);

  try {
    await persistProduct(item);
    resetForm();
    renderAll();
    renderAdmin();
    toast(existing ? "Product updated!" : "Product saved!");
  } catch (err) {
    toast(err.message || "Save failed");
  }
});

document.getElementById("cancelEdit").addEventListener("click", resetForm);

document.getElementById("channelsForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  channels = {
    instagram: document.getElementById("cInstagram").value.trim(),
    youtube: document.getElementById("cYoutube").value.trim(),
    telegram: document.getElementById("cTelegram").value.trim()
  };
  try {
    await persistChannels(channels);
    renderChannels();
    toast("Channel links saved!");
  } catch (err) {
    toast(err.message || "Could not save channels");
  }
});

document.getElementById("adminProductList").addEventListener("click", async (e) => {
  const edit = e.target.closest("[data-edit]");
  if (edit) { editProduct(edit.dataset.edit); return; }
  const del = e.target.closest("[data-delete]");
  if (del && confirm("Delete this product?")) {
    const id = del.dataset.delete;
    products = products.filter((p) => p.id !== id);
    wishlist = wishlist.filter((w) => w !== id);
    cart = cart.filter((c) => c.id !== id);
    compareList = compareList.filter((c) => c !== id);
    saveWishlist();
    saveCart();
    saveCompare();
    try {
      await removeProductRemote(id);
      renderAll();
      renderAdmin();
      toast("Product deleted");
    } catch (err) {
      toast(err.message || "Delete failed");
    }
  }
});

document.getElementById("resetDemoBtn").addEventListener("click", async () => {
  if (confirm("Restore starter demo products?")) {
    products = starterProducts.map((p) => ({ ...p }));
    try {
      await persistBulkProducts(products, channels);
      renderAll();
      renderAdmin();
      toast("Starter catalog restored");
    } catch (err) {
      toast(err.message || "Restore failed");
    }
  }
});

document.getElementById("exportData").addEventListener("click", () => {
  const payload = { brand: "Buynew Original Products", exportedAt: new Date().toISOString(), products, channels };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "buynew-original-backup.json";
  a.click();
  URL.revokeObjectURL(a.href);
});

document.getElementById("importData").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    const nextProducts = Array.isArray(data) ? data : data.products;
    if (!Array.isArray(nextProducts) || !nextProducts.every((p) => p.name && p.id)) throw new Error("Invalid");
    if (confirm("Replace current catalog with this backup?")) {
      products = nextProducts;
      if (data.channels && typeof data.channels === "object") channels = { ...starterChannels, ...data.channels };
      await persistBulkProducts(products, channels);
      renderAll();
      renderAdmin();
      toast("Backup imported!");
    }
  } catch {
    toast("Invalid backup JSON file");
  }
  e.target.value = "";
});

// Close Modals
document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", () => document.getElementById(btn.dataset.close).classList.add("hidden"));
});
document.querySelectorAll(".modal-backdrop").forEach((b) => {
  b.addEventListener("click", (e) => { if (e.target === b) b.classList.add("hidden"); });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.add("hidden"));
});

function checkDeepLinkedProduct() {
  const pid = new URLSearchParams(window.location.search).get("product");
  if (pid && products.some((p) => p.id === pid)) showProduct(pid);
}

function renderAll() {
  renderDeals();
  renderProducts();
  renderRecentlyViewed();
  renderVideos();
  renderChannels();
  renderHeaderCounters();
  updateSeoSchema();
}

document.getElementById("year").textContent = new Date().getFullYear();
renderAll();
startCarouselAuto();
initBackend().then(checkDeepLinkedProduct);
