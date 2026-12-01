import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();
const P = "/make-server-626492fc";
const BUCKET = "make-626492fc-lt-minds-media";
const MAX_IMAGE = 10 * 1024 * 1024;
const MAX_VIDEO = 50 * 1024 * 1024;

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

app.use("*", logger(console.log));
app.use("/*", cors({ origin: "*", allowHeaders: ["Content-Type", "Authorization", "apikey", "x-user-token"], allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], exposeHeaders: ["Content-Length"], maxAge: 600 }));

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

const byDate = (a: any, b: any) => (b.eventDate || b.createdAt).localeCompare(a.eventDate || a.createdAt);
const allVideos = async () => ((await kv.getByPrefix("video:")) as any[]).sort(byDate);
const allEngagements = async () => ((await kv.getByPrefix("engagement:")) as any[]).sort(byDate);

// ---------- public ----------
app.get(`${P}/health`, (c) => c.json({ status: "ok" }));

app.get(`${P}/public/library`, async (c) => {
  try {
    const videos = (await allVideos()).filter((v) => v.status === "published");
    const byId = new Map(videos.map((v) => [v.id, v]));
    const engagements = (await allEngagements()).filter((e) => e.status === "published").map((e) => ({ ...e, video: e.videoId ? byId.get(e.videoId) ?? null : null }));
    return c.json({ videos, engagements });
  } catch (e) {
    console.log("public library error", e);
    return c.json({ error: "Could not load the library." }, 500);
  }
});

// ---------- setup & session ----------
app.get(`${P}/setup/status`, async (c) => c.json({ needsSetup: !(await kv.get("admin:created")) }));

app.post(`${P}/setup`, async (c) => {
  try {
    if (await kv.get("admin:created")) return c.json({ error: "An admin account already exists." }, 403);
    const secret = Deno.env.get("ADMIN_SETUP_CODE");
    if (!secret) return c.json({ error: "The setup code has not been configured yet." }, 500);
    const b = await c.req.json();
    const email = str(b.email, 200).toLowerCase(), password = typeof b.password === "string" ? b.password : "", code = typeof b.code === "string" ? b.code : "";
    if (code !== secret) return c.json({ error: "That setup code is not correct." }, 403);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return c.json({ error: "Please enter a valid email address." }, 400);
    if (password.length < 10) return c.json({ error: "Use a password of at least 10 characters." }, 400);
    const { error } = await sb.auth.admin.createUser({ email, password, email_confirm: true, app_metadata: { role: "admin" } });
    if (error) return c.json({ error: error.message }, 400);
    await kv.set("admin:created", { email, at: new Date().toISOString() });
    return c.json({ ok: true });
  } catch (e) {
    console.log("setup error", e);
    return c.json({ error: "Setup failed. Please try again." }, 500);
  }
});

app.get(`${P}/admin/whoami`, async (c) => ((await requireAdmin(c)) ? c.json({ ok: true }) : deny(c)));

// ---------- admin ----------
app.get(`${P}/admin/library`, async (c) => {
  if (!(await requireAdmin(c))) return deny(c);
  return c.json({ videos: await allVideos(), engagements: await allEngagements() });
});

for (const kind of ["video", "engagement"] as const) {
  const clean = kind === "video" ? cleanVideo : cleanEngagement;
  const urlsOf = (d: any) => (kind === "video" ? [d.videoFileUrl, d.thumbUrl] : (d.photos ?? []).map((p: any) => p.url));

  app.post(`${P}/admin/${kind}s`, async (c) => {
    if (!(await requireAdmin(c))) return deny(c);
    const r: any = clean(await c.req.json().catch(() => ({})));
    if (r.error) return c.json({ error: r.error }, 400);
    const now = new Date().toISOString();
    const doc = { id: crypto.randomUUID(), ...r.value, createdAt: now, updatedAt: now };
    await kv.set(`${kind}:${doc.id}`, doc);
    return c.json({ doc });
  });

  app.put(`${P}/admin/${kind}s/:id`, async (c) => {
    if (!(await requireAdmin(c))) return deny(c);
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

app.post(`${P}/admin/upload`, async (c) => {
  if (!(await requireAdmin(c))) return deny(c);
  try {
    await ensureBucket();
    const form = await c.req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return c.json({ error: "No file received." }, 400);
    const isImage = /^image\/(jpeg|png|webp|gif|avif)$/.test(file.type);
    const isVideo = /^video\/(mp4|webm|quicktime)$/.test(file.type);
    if (!isImage && !isVideo) return c.json({ error: "Please upload a JPG, PNG, WebP image or an MP4 video." }, 400);
    if (file.size > (isImage ? MAX_IMAGE : MAX_VIDEO)) return c.json({ error: isImage ? "Images must be under 10 MB." : "Videos must be under 50 MB. For longer videos, paste a YouTube or Vimeo link instead." }, 400);
    const ext = (file.name.split(".").pop() || (isImage ? "jpg" : "mp4")).toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "bin";
    const path = `${isImage ? "images" : "videos"}/${crypto.randomUUID()}.${ext}`;
    const { error } = await sb.storage.from(BUCKET).upload(path, await file.arrayBuffer(), { contentType: file.type, upsert: false });
    if (error) return c.json({ error: error.message }, 500);
    return c.json({ url: publicBase() + path });
  } catch (e) {
    console.log("upload error", e);
    return c.json({ error: "Upload failed. Please try again." }, 500);
  }
});

Deno.serve(app.fetch);
