const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const CATALOG_FILE = path.join(DATA_DIR, "catalog.json");
const AUTH_FILE = path.join(DATA_DIR, "auth.json");
const SESSION_COOKIE = "buynew_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
const MAX_BODY_BYTES = 2 * 1024 * 1024; // 2 MB

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8"
};

const PUBLIC_FILES = new Set([
  "/index.html",
  "/privacy.html",
  "/contact.html",
  "/styles.css",
  "/app.js",
  "/config.js",
  "/robots.txt",
  "/sitemap.xml"
]);

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(CATALOG_FILE)) {
    fs.writeFileSync(
      CATALOG_FILE,
      JSON.stringify({ products: [], channels: { instagram: "", youtube: "", telegram: "" } }, null, 2)
    );
  }
}

function readCatalog() {
  ensureDataDir();
  try {
    const data = JSON.parse(fs.readFileSync(CATALOG_FILE, "utf8"));
    return {
      products: Array.isArray(data.products) ? data.products : [],
      channels: data.channels && typeof data.channels === "object"
        ? data.channels
        : { instagram: "", youtube: "", telegram: "" }
    };
  } catch {
    return { products: [], channels: { instagram: "", youtube: "", telegram: "" } };
  }
}

function writeCatalog(catalog) {
  ensureDataDir();
  const tmpFile = CATALOG_FILE + ".tmp";
  fs.writeFileSync(tmpFile, JSON.stringify(catalog, null, 2));
  fs.renameSync(tmpFile, CATALOG_FILE);
}

function readAuthStore() {
  ensureDataDir();
  if (!fs.existsSync(AUTH_FILE)) return null;
  try {
    return JSON.parse(fs.readFileSync(AUTH_FILE, "utf8"));
  } catch {
    return null;
  }
}

function writeAuthStore(authData) {
  ensureDataDir();
  const tmpFile = AUTH_FILE + ".tmp";
  fs.writeFileSync(tmpFile, JSON.stringify(authData, null, 2));
  fs.renameSync(tmpFile, AUTH_FILE);
}

function getSessionSecret() {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  const auth = readAuthStore();
  if (auth && auth.sessionSecret) return auth.sessionSecret;
  const generated = crypto.randomBytes(32).toString("hex");
  writeAuthStore({ ...(auth || {}), sessionSecret: generated });
  return generated;
}

function hasEnvAdmin() {
  return Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD);
}

function hasConfiguredAdmin() {
  if (hasEnvAdmin()) return true;
  const auth = readAuthStore();
  return Boolean(auth && auth.email && auth.passwordHash && auth.salt);
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, passwordHash: derived };
}

function verifyPassword(password, salt, storedHash) {
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(storedHash, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function signSession(email) {
  const payload = Buffer.from(
    JSON.stringify({ email, exp: Date.now() + SESSION_TTL_MS })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function parseCookies(req) {
  const header = req.headers.cookie || "";
  const out = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    out[key] = decodeURIComponent(val);
  }
  return out;
}

function verifySession(req) {
  const cookies = parseCookies(req);
  const token = cookies[SESSION_COOKIE];
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!data.email || !data.exp || Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}

function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function setSessionCookieHeader(token) {
  const maxAge = Math.floor(SESSION_TTL_MS / 1000);
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${maxAge}`;
}

function clearSessionCookieHeader() {
  return `${SESSION_COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`;
}

function requireAdmin(req, res) {
  const session = verifySession(req);
  if (!session) {
    sendJson(res, 401, { error: "Admin login required" });
    return null;
  }
  return session;
}

async function handleApi(req, res, pathname) {
  if (req.method === "GET" && pathname === "/api/health") {
    const session = verifySession(req);
    return sendJson(res, 200, {
      ok: true,
      mode: "node",
      hasAdmin: hasConfiguredAdmin(),
      authenticated: Boolean(session),
      adminEmail: session ? session.email : null
    });
  }

  if (req.method === "GET" && pathname === "/api/catalog") {
    return sendJson(res, 200, readCatalog());
  }

  if (req.method === "POST" && pathname === "/api/auth/setup") {
    if (hasConfiguredAdmin()) {
      return sendJson(res, 403, { error: "Admin account already exists. Please sign in." });
    }
    const body = await readBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (!email.includes("@") || password.length < 8) {
      return sendJson(res, 400, { error: "Enter a valid email and a password of at least 8 characters." });
    }
    const existing = readAuthStore() || {};
    const { salt, passwordHash } = hashPassword(password);
    const sessionSecret = existing.sessionSecret || crypto.randomBytes(32).toString("hex");
    writeAuthStore({ email, salt, passwordHash, sessionSecret, createdAt: new Date().toISOString() });
    const token = signSession(email);
    return sendJson(
      res,
      201,
      { ok: true, email },
      { "Set-Cookie": setSessionCookieHeader(token) }
    );
  }

  if (req.method === "POST" && pathname === "/api/auth/login") {
    if (!hasConfiguredAdmin()) {
      return sendJson(res, 400, { error: "No admin account set up yet. Create your admin account first." });
    }
    const body = await readBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    let valid = false;
    if (hasEnvAdmin()) {
      const envEmail = process.env.ADMIN_EMAIL.trim().toLowerCase();
      const envPass = process.env.ADMIN_PASSWORD;
      valid = email === envEmail && password === envPass;
    } else {
      const auth = readAuthStore();
      valid = auth && email === auth.email && verifyPassword(password, auth.salt, auth.passwordHash);
    }

    if (!valid) {
      return sendJson(res, 401, { error: "Invalid email or password." });
    }

    const token = signSession(email);
    return sendJson(
      res,
      200,
      { ok: true, email },
      { "Set-Cookie": setSessionCookieHeader(token) }
    );
  }

  if (req.method === "POST" && pathname === "/api/auth/logout") {
    return sendJson(res, 200, { ok: true }, { "Set-Cookie": clearSessionCookieHeader() });
  }

  if (req.method === "POST" && pathname === "/api/products") {
    if (!requireAdmin(req, res)) return;
    const item = await readBody(req);
    if (!item || !item.id || !item.name) {
      return sendJson(res, 400, { error: "Product id and name are required." });
    }
    const catalog = readCatalog();
    const idx = catalog.products.findIndex((p) => p.id === item.id);
    if (idx >= 0) {
      catalog.products[idx] = item;
    } else {
      catalog.products.unshift(item);
    }
    writeCatalog(catalog);
    return sendJson(res, 200, { ok: true, product: item });
  }

  if (req.method === "POST" && pathname === "/api/products/bulk") {
    if (!requireAdmin(req, res)) return;
    const body = await readBody(req);
    if (!Array.isArray(body.products)) {
      return sendJson(res, 400, { error: "Products array is required." });
    }
    const catalog = readCatalog();
    catalog.products = body.products;
    if (body.channels && typeof body.channels === "object") {
      catalog.channels = body.channels;
    }
    writeCatalog(catalog);
    return sendJson(res, 200, { ok: true, count: catalog.products.length });
  }

  if (req.method === "DELETE" && pathname.startsWith("/api/products/")) {
    if (!requireAdmin(req, res)) return;
    const id = decodeURIComponent(pathname.slice("/api/products/".length));
    const catalog = readCatalog();
    catalog.products = catalog.products.filter((p) => p.id !== id);
    writeCatalog(catalog);
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === "PUT" && pathname === "/api/channels") {
    if (!requireAdmin(req, res)) return;
    const channels = await readBody(req);
    const catalog = readCatalog();
    catalog.channels = {
      instagram: String(channels.instagram || "").trim(),
      youtube: String(channels.youtube || "").trim(),
      telegram: String(channels.telegram || "").trim()
    };
    writeCatalog(catalog);
    return sendJson(res, 200, { ok: true, channels: catalog.channels });
  }

  return sendJson(res, 404, { error: "API route not found" });
}

function serveStatic(res, pathname) {
  const cleanPath = pathname === "/" ? "/index.html" : pathname;
  const isAsset = cleanPath.startsWith("/assets/");
  if (!PUBLIC_FILES.has(cleanPath) && !isAsset) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Not found");
  }

  const filePath = path.normalize(path.join(ROOT, cleanPath));
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Not found");
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Cache-Control": isAsset ? "public, max-age=86400" : "no-cache",
      "X-Content-Type-Options": "nosniff"
    });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (reqUrl.pathname.startsWith("/api/")) {
      return await handleApi(req, res, reqUrl.pathname);
    }
    return serveStatic(res, reqUrl.pathname);
  } catch (err) {
    return sendJson(res, 500, { error: err.message || "Server error" });
  }
});

ensureDataDir();
server.listen(PORT, HOST, () => {
  console.log(`Buynew Original Products server running at http://localhost:${PORT}`);
});
