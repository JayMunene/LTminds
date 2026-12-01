import { Hono } from "npm:hono";
import { bodyLimit } from "npm:hono/body-limit";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();
const P = "/make-server-626492fc";
const BUCKET = "make-626492fc-lt-minds-media";
const MAX_IMAGE = 10 * 1024 * 1024;
const MAX_VIDEO = 50 * 1024 * 1024;
const MAX_DOCUMENT = 20 * 1024 * 1024;
const JSON_BODY_LIMIT = 64 * 1024;
const SETUP_BODY_LIMIT = 8 * 1024;
const UPLOAD_BODY_LIMIT = MAX_VIDEO + 1024 * 1024;
const jsonBodyLimit = bodyLimit({ maxSize: JSON_BODY_LIMIT });
const setupBodyLimit = bodyLimit({ maxSize: SETUP_BODY_LIMIT });
const uploadBodyLimit = bodyLimit({ maxSize: UPLOAD_BODY_LIMIT });
const trustedOrigins = new Set([
  "https://ltminds.vercel.app",
  "https://ltminds-jay-munenes-projects.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);
const corsOrigin = (origin: string) =>
  trustedOrigins.has(origin) || /^https:\/\/ltminds-[a-z0-9-]+-jay-munenes-projects\.vercel\.app$/.test(origin)
    ? origin
    : "https://ltminds.vercel.app";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

app.use("*", logger(console.log));
app.use("/*", cors({ origin: corsOrigin, allowHeaders: ["Content-Type", "Authorization", "apikey", "x-user-token"], allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], exposeHeaders: ["Content-Length"], maxAge: 600 }));

// ---------- helpers ----------
let bucketReady: Promise<void> | null = null;
const ensureBucket = () => (bucketReady ??= (async () => {
  const { data } = await sb.storage.listBuckets();
  if (!data?.some((b) => b.name === BUCKET)) {
    const { error } = await sb.storage.createBucket(BUCKET, { public: true, fileSizeLimit: MAX_VIDEO });
    if (error) throw error;
  }
})());

const publicBase = () => `${Deno.env.get("SUPABASE_URL")}/storage/v1/object/public/${BUCKET}/`;
const ownUrl = (u: unknown) => (typeof u === "string" && u.startsWith(publicBase()) ? u : "");
const pathOf = (u: string) => u.slice(publicBase().length);
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const bool = (v: unknown) => v === true;
const status = (v: unknown) => (v === "published" ? "published" : "draft");
const isoDate = (v: unknown) => { const s = str(v, 40); return s && !Number.isNaN(Date.parse(s)) ? s : ""; };
const CATEGORIES = ["talk", "interview", "teaching", "event", "other"];
const VIDEO_URL = /^(https?:\/\/(www\.)?(youtube\.com\/(watch\?|embed\/|shorts\/|live\/)|youtu\.be\/|vimeo\.com\/)[^\s]+|https?:\/\/[^\s]+\.(mp4|webm|mov)(\?[^\s]*)?)$/i;

async function requireAdmin(c: any) {
  const token = c.req.header("x-user-token");
  if (!token) return null;
  const { data, error } = await sb.auth.getUser(token);
  if (error || !data.user || data.user.app_metadata?.role !== "admin") return null;
  return data.user;
}
const deny = (c: any) => c.json({ error: "Please sign in again." }, 401);
const adminOnly = async (c: any, next: () => Promise<void>) => {
  if (!(await requireAdmin(c))) return deny(c);
  await next();
};

async function adminSetupComplete() {
  const [legacyMarker, { data, error }] = await Promise.all([
    kv.get("admin:created"),
    sb.from("admin_setup_guard").select("completed_at").eq("id", 1).maybeSingle(),
  ]);
  if (error) throw error;
  return Boolean(legacyMarker || data?.completed_at);
}

async function removeFiles(urls: string[]) {
  const paths = urls.filter((u) => u && u.startsWith(publicBase())).map(pathOf);
  if (paths.length) await sb.storage.from(BUCKET).remove(paths).catch((e) => console.log("storage remove failed", e));
}

function cleanVideo(b: any) {
  const source = b.videoSource === "upload" ? "upload" : "link";
  const out = {
    title: str(b.title, 160), description: str(b.description, 600), videoSource: source,
    videoUrl: source === "link" ? str(b.videoUrl, 500) : "", videoFileUrl: source === "upload" ? ownUrl(b.videoFileUrl) : "",
    thumbUrl: ownUrl(b.thumbUrl), category: CATEGORIES.includes(b.category) ? b.category : "other",
    eventDate: isoDate(b.eventDate), featured: bool(b.featured), status: status(b.status),
  };
  if (!out.title) return { error: "Please add a title." };
  if (source === "link" && !VIDEO_URL.test(out.videoUrl)) return { error: "That link is not recognised. Use a YouTube, Vimeo or direct .mp4 link." };
  if (source === "upload" && !out.videoFileUrl) return { error: "Please upload a video file." };
  return { value: out };
}

function cleanEngagement(b: any) {
  const photos = Array.isArray(b.photos) ? b.photos.slice(0, 30).map((p: any) => ({ url: ownUrl(p?.url), caption: str(p?.caption, 200) })).filter((p: any) => p.url) : [];
  const out = {
    name: str(b.name, 200), organiser: str(b.organiser, 200), eventDate: isoDate(b.eventDate), location: str(b.location, 200),
    role: str(b.role, 200), topic: str(b.topic, 200), description: str(b.description, 1500), photos,
    videoId: str(b.videoId, 60), link: str(b.link, 500), status: status(b.status),
  };
  if (!out.name || !out.organiser) return { error: "Please add the event name and organiser." };
  if (!out.eventDate) return { error: "Please add the event date." };
  if (out.link && !/^https?:\/\//i.test(out.link)) return { error: "The event link must start with https://" };
  return { value: out };
}

function cleanArticle(b: any) {
  const out = {
    title: str(b.title, 160), summary: str(b.summary, 500), body: str(b.body, 20000),
    coverUrl: ownUrl(b.coverUrl), status: status(b.status),
  };
  if (!out.title || !out.summary || !out.body) return { error: "Please add an article title, summary and body." };
  return { value: out };
}

function cleanDownload(b: any) {
  const fileUrl = ownUrl(b.fileUrl);
  const out = { title: str(b.title, 160), description: str(b.description, 500), fileUrl, status: status(b.status) };
  if (!out.title || !out.description) return { error: "Please add a title and description." };
  if (!out.fileUrl || !pathOf(out.fileUrl).startsWith("documents/")) return { error: "Please upload a PDF document." };
  return { value: out };
}

const byDate = (a: any, b: any) => (b.eventDate || b.createdAt).localeCompare(a.eventDate || a.createdAt);
const allEngagements = async () => ((await kv.getByPrefix("engagement:")) as any[]).sort(byDate);
const readLibraryCollections = async () => {
  const { data, error } = await sb.from("kv_store_626492fc").select("key, value")
    .or("key.like.video:%,key.like.engagement:%,key.like.article:%,key.like.download:%");
  if (error) throw new Error(`Library query failed: ${error.message}`);

  const collections = { videos: [] as any[], engagements: [] as any[], articles: [] as any[], downloads: [] as any[] };
  for (const row of data ?? []) {
    if (row.key.startsWith("video:")) collections.videos.push(row.value);
    else if (row.key.startsWith("engagement:")) collections.engagements.push(row.value);
    else if (row.key.startsWith("article:")) collections.articles.push(row.value);
    else if (row.key.startsWith("download:")) collections.downloads.push(row.value);
  }
  collections.videos.sort(byDate);
  collections.engagements.sort(byDate);
  collections.articles.sort(byDate);
  collections.downloads.sort(byDate);
  return collections;
};

// ---------- public ----------
app.get(`${P}/health`, (c) => c.json({ status: "ok" }));

app.get(`${P}/public/library`, async (c) => {
  try {
    const { videos: allVideos, engagements: allEngagements, articles: allArticles, downloads: allDownloads } = await readLibraryCollections();
    const videos = allVideos.filter((v) => v.status === "published");
    const byId = new Map(videos.map((v) => [v.id, v]));
    const engagements = allEngagements.filter((e) => e.status === "published").map((e) => ({ ...e, video: e.videoId ? byId.get(e.videoId) ?? null : null }));
    const articles = allArticles.filter((a) => a.status === "published");
    const downloads = allDownloads.filter((d) => d.status === "published");
    return c.json({ videos, engagements, articles, downloads });
  } catch (e) {
    console.log("public library error", e);
    return c.json({ error: "Could not load the library." }, 500);
  }
});

// ---------- setup & session ----------
app.get(`${P}/setup/status`, async (c) => {
  try {
    return c.json({ needsSetup: !(await adminSetupComplete()) });
  } catch (e) {
    console.log("setup status error", e);
    return c.json({ error: "Setup status is unavailable." }, 503);
  }
});

app.post(`${P}/setup`, setupBodyLimit, async (c) => {
  let setupClaimed = false;
  let userCreated = false;
  try {
    if (await adminSetupComplete()) return c.json({ error: "An admin account already exists." }, 403);
    const secret = Deno.env.get("ADMIN_SETUP_CODE");
    if (!secret || secret.length < 32) {
      console.log("ADMIN_SETUP_CODE must contain at least 32 characters.");
      return c.json({ error: "Secure admin setup is not configured." }, 500);
    }
    const b = await c.req.json().catch(() => ({}));
    const email = str(b.email, 200).toLowerCase();
    const password = typeof b.password === "string" ? b.password : "";
    const code = typeof b.code === "string" && b.code.length <= 256 ? b.code : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return c.json({ error: "Please enter a valid email address." }, 400);
    if (password.length < 10 || password.length > 256) return c.json({ error: "Use a password between 10 and 256 characters." }, 400);

    const { data: claimRows, error: claimError } = await sb.rpc("claim_admin_setup_attempt", { p_code_valid: code === secret });
    if (claimError) {
      console.log("setup rate-limit error", claimError);
      return c.json({ error: "Admin setup is temporarily unavailable." }, 503);
    }
    const claim = claimRows?.[0];
    if (!claim) return c.json({ error: "Admin setup is temporarily unavailable." }, 503);
    if (claim.decision === "completed") return c.json({ error: "An admin account already exists." }, 403);
    if (claim.decision === "rate_limited") {
      c.header("Retry-After", String(Math.max(1, claim.retry_after_seconds)));
      return c.json({ error: "Too many setup attempts. Try again later." }, 429);
    }
    if (claim.decision === "in_progress") {
      c.header("Retry-After", String(Math.max(1, claim.retry_after_seconds)));
      return c.json({ error: "Admin setup is already in progress." }, 409);
    }
    if (claim.decision === "invalid_code") return c.json({ error: "That setup code is not correct." }, 403);
    if (claim.decision !== "claimed") return c.json({ error: "Admin setup is temporarily unavailable." }, 503);
    setupClaimed = true;

    const { error } = await sb.auth.admin.createUser({ email, password, email_confirm: true, app_metadata: { role: "admin" } });
    if (error) {
      const { error: releaseError } = await sb.rpc("finish_admin_setup_attempt", { p_completed: false });
      if (releaseError) console.log("setup lock release error", releaseError);
      else setupClaimed = false;
      console.log("admin account creation error", error);
      return c.json({ error: "Could not create the admin account. Check that the email is not already registered." }, 400);
    }
    userCreated = true;
    await kv.set("admin:created", { email, at: new Date().toISOString() });
    const { error: completionError } = await sb.rpc("finish_admin_setup_attempt", { p_completed: true });
    if (completionError) console.log("setup completion error", completionError);
    else setupClaimed = false;
    return c.json({ ok: true });
  } catch (e) {
    console.log("setup error", e);
    if (setupClaimed) {
      const { error: completionError } = await sb.rpc("finish_admin_setup_attempt", { p_completed: userCreated });
      if (completionError) console.log("setup lock finalization error", completionError);
      else if (userCreated) return c.json({ ok: true });
    }
    return c.json({ error: userCreated ? "The admin account was created, but setup finalization failed. Try signing in." : "Setup failed. Please try again." }, 500);
  }
});

app.get(`${P}/admin/whoami`, async (c) => ((await requireAdmin(c)) ? c.json({ ok: true }) : deny(c)));

// ---------- admin ----------
app.get(`${P}/admin/library`, async (c) => {
  if (!(await requireAdmin(c))) return deny(c);
  return c.json(await readLibraryCollections());
});

for (const kind of ["video", "engagement", "article", "download"] as const) {
  const clean = kind === "video" ? cleanVideo : kind === "engagement" ? cleanEngagement : kind === "article" ? cleanArticle : cleanDownload;
  const urlsOf = (d: any) => kind === "video" ? [d.videoFileUrl, d.thumbUrl]
    : kind === "engagement" ? (d.photos ?? []).map((p: any) => p.url)
      : kind === "article" ? [d.coverUrl] : [d.fileUrl];

  app.post(`${P}/admin/${kind}s`, adminOnly, jsonBodyLimit, async (c) => {
    const r: any = clean(await c.req.json().catch(() => ({})));
    if (r.error) return c.json({ error: r.error }, 400);
    const now = new Date().toISOString();
    const doc = { id: crypto.randomUUID(), ...r.value, createdAt: now, updatedAt: now };
    await kv.set(`${kind}:${doc.id}`, doc);
    return c.json({ doc });
  });

  app.put(`${P}/admin/${kind}s/:id`, adminOnly, jsonBodyLimit, async (c) => {
    const id = c.req.param("id");
    const old = await kv.get(`${kind}:${id}`);
    if (!old) return c.json({ error: "Not found." }, 404);
    const r: any = clean(await c.req.json().catch(() => ({})));
    if (r.error) return c.json({ error: r.error }, 400);
    const doc = { ...old, ...r.value, id, updatedAt: new Date().toISOString() };
    await kv.set(`${kind}:${id}`, doc);
    const keep = new Set(urlsOf(doc));
    await removeFiles(urlsOf(old).filter((u: string) => u && !keep.has(u)));
    return c.json({ doc });
  });

  app.delete(`${P}/admin/${kind}s/:id`, async (c) => {
    if (!(await requireAdmin(c))) return deny(c);
    const id = c.req.param("id");
    const old = await kv.get(`${kind}:${id}`);
    if (!old) return c.json({ ok: true });
    await kv.del(`${kind}:${id}`);
    await removeFiles(urlsOf(old));
    if (kind === "video") {
      // Detach the deleted video from any engagement that referenced it.
      for (const e of await allEngagements()) if (e.videoId === id) await kv.set(`engagement:${e.id}`, { ...e, videoId: "" });
    }
    return c.json({ ok: true });
  });
}

app.post(`${P}/admin/upload`, adminOnly, uploadBodyLimit, async (c) => {
  try {
    await ensureBucket();
    const form = await c.req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return c.json({ error: "No file received." }, 400);
    const isImage = /^image\/(jpeg|png|webp|gif|avif)$/.test(file.type);
    const isVideo = /^video\/(mp4|webm|quicktime)$/.test(file.type);
    const isDocument = file.type === "application/pdf";
    if (!isImage && !isVideo && !isDocument) return c.json({ error: "Please upload a JPG, PNG or WebP image, a supported video, or a PDF document." }, 400);
    const maxSize = isImage ? MAX_IMAGE : isVideo ? MAX_VIDEO : MAX_DOCUMENT;
    if (file.size > maxSize) return c.json({ error: isImage ? "Images must be under 10 MB." : isVideo ? "Videos must be under 50 MB. For longer videos, paste a YouTube or Vimeo link instead." : "PDF documents must be under 20 MB." }, 400);
    const ext = (file.name.split(".").pop() || (isImage ? "jpg" : isVideo ? "mp4" : "pdf")).toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "bin";
    const folder = isImage ? "images" : isVideo ? "videos" : "documents";
    const path = `${folder}/${crypto.randomUUID()}.${ext}`;
    const { error } = await sb.storage.from(BUCKET).upload(path, await file.arrayBuffer(), { contentType: file.type, upsert: false });
    if (error) {
      console.log("storage upload error", error);
      return c.json({ error: "Upload failed. Please try again." }, 500);
    }
    return c.json({ url: publicBase() + path });
  } catch (e) {
    console.log("upload error", e);
    return c.json({ error: "Upload failed. Please try again." }, 500);
  }
});

Deno.serve(app.fetch);
