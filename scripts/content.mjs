#!/usr/bin/env node
// Usage:
//   node scripts/content.mjs check            validate content/library.json against the rules
//   node --env-file=.env.local scripts/content.mjs import [--dry]   check, upload and publish
import { readFileSync, existsSync, statSync, writeFileSync, openSync, readSync, closeSync } from "node:fs"
import { join, extname, relative } from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = fileURLToPath(new URL("../content/", import.meta.url))
const LIB = process.env.CONTENT_FILE || join(ROOT, "library.json")
const MEDIA = join(ROOT, "media")
const STATE = join(ROOT, ".imported.json")

const LIMITS = { photoMinLongSide: 2000, coverMinLongSide: 1280, maxPhotos: 5, imageMB: 10, videoMB: 50 }
const CATEGORIES = ["talk", "interview", "teaching", "event", "other"]
const VIDEO_URL = /^(https?:\/\/(www\.)?(youtube\.com\/(watch\?|embed\/|shorts\/|live\/)|youtu\.be\/|vimeo\.com\/)[^\s]+|https?:\/\/[^\s]+\.(mp4|webm|mov)(\?[^\s]*)?)$/i
const BANNED = /\b(guarantee[ds]?|cure[ds]?|100\s?%|miracle|instant results?|no risk)\b/i
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/
const DATE = /^\d{4}-\d{2}-\d{2}$/

const errors = []
const err = (where, msg) => errors.push(`${where}: ${msg}`)

function jpegSize(path) {
  const fd = openSync(path, "r")
  try {
    const head = Buffer.alloc(2)
    readSync(fd, head, 0, 2, 0)
    if (head[0] !== 0xff || head[1] !== 0xd8) return null
    let pos = 2
    const buf = Buffer.alloc(9)
    for (;;) {
      readSync(fd, buf, 0, 4, pos)
      if (buf[0] !== 0xff) return null
      const marker = buf[1]
      const len = buf.readUInt16BE(2)
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        readSync(fd, buf, 0, 9, pos + 4)
        return { h: buf.readUInt16BE(1), w: buf.readUInt16BE(3) }
      }
      pos += 2 + len
    }
  } catch { return null } finally { closeSync(fd) }
}

const str = (v) => (typeof v === "string" ? v.trim() : "")
const placeholder = (v) => /REPLACE_ME/.test(str(v))

function checkText(where, field, v, { required = true, max }) {
  const s = str(v)
  if (!s) return required && err(where, `"${field}" is required`)
  if (placeholder(s)) return err(where, `"${field}" still contains REPLACE_ME`)
  if (s.length > max) err(where, `"${field}" is ${s.length} characters (maximum ${max})`)
  if (BANNED.test(s)) err(where, `"${field}" promises results ("${s.match(BANNED)[0]}"). The brief forbids guaranteed results`)
}

function checkFile(where, field, rel, { exts, minLongSide, maxMB }) {
  if (!rel) return err(where, `"${field}" is required`)
  if (rel.includes("..") || rel.startsWith("/")) return err(where, `"${field}" must be a file name inside content/media`)
  const path = join(MEDIA, rel)
  if (!existsSync(path)) return err(where, `"${field}": file not found at content/media/${rel}`)
  const ext = extname(rel).toLowerCase()
  if (!exts.includes(ext)) return err(where, `"${field}" must be ${exts.join(" or ")} (got ${ext || "no extension"})`)
  const mb = statSync(path).size / 1048576
  if (mb > maxMB) err(where, `"${field}" is ${mb.toFixed(1)} MB (maximum ${maxMB} MB)`)
  if (minLongSide) {
    const d = jpegSize(path)
    if (!d) err(where, `"${field}" is not a readable JPG`)
    else if (Math.max(d.w, d.h) < minLongSide) err(where, `"${field}" is ${d.w}x${d.h}px. The longest side must be at least ${minLongSide}px`)
  }
}

export function validate(lib) {
  errors.length = 0
  const vslugs = new Set()
  const eslugs = new Set()
  if (!lib || typeof lib !== "object") { err("library.json", "must be an object with \"videos\" and \"engagements\" lists"); return errors }

  ;(lib.videos ?? []).forEach((v, i) => {
    const w = `videos[${i}]${v.slug ? ` (${v.slug})` : ""}`
    if (!SLUG.test(str(v.slug)) || placeholder(v.slug)) err(w, `"slug" must be short, lowercase, words joined by hyphens (e.g. understanding-anxiety-2025)`)
    else if (vslugs.has(v.slug)) err(w, `duplicate slug`)
    else vslugs.add(v.slug)
    checkText(w, "title", v.title, { max: 160 })
    checkText(w, "description", v.description, { required: false, max: 600 })
    if (!CATEGORIES.includes(v.category)) err(w, `"category" must be one of: ${CATEGORIES.join(", ")}`)
    if (!DATE.test(str(v.date)) || Number.isNaN(Date.parse(v.date))) err(w, `"date" must look like 2025-01-31`)
    for (const k of ["featured", "published"]) if (typeof v[k] !== "boolean") err(w, `"${k}" must be true or false`)
    if (v.source === "link") {
      if (placeholder(v.url) || !VIDEO_URL.test(str(v.url))) err(w, `"url" must be a real YouTube, Vimeo or direct .mp4 link`)
    } else if (v.source === "upload") {
      checkFile(w, "file", str(v.file), { exts: [".mp4"], maxMB: LIMITS.videoMB })
    } else err(w, `"source" must be "link" or "upload"`)
    if (str(v.cover)) checkFile(w, "cover", str(v.cover), { exts: [".jpg", ".jpeg"], minLongSide: LIMITS.coverMinLongSide, maxMB: LIMITS.imageMB })
    else if (v.source === "upload") err(w, `"cover" is required for uploaded videos (a JPG still from the video)`)
  })

  ;(lib.engagements ?? []).forEach((e, i) => {
    const w = `engagements[${i}]${e.slug ? ` (${e.slug})` : ""}`
    if (!SLUG.test(str(e.slug)) || placeholder(e.slug)) err(w, `"slug" must be short, lowercase, words joined by hyphens (e.g. nairobi-youth-summit-2025)`)
    else if (eslugs.has(e.slug)) err(w, `duplicate slug`)
    else eslugs.add(e.slug)
    checkText(w, "name", e.name, { max: 200 })
    checkText(w, "organiser", e.organiser, { max: 200 })
    checkText(w, "location", e.location, { max: 200 })
    checkText(w, "role", e.role, { max: 200 })
    checkText(w, "topic", e.topic, { max: 200 })
    checkText(w, "description", e.description, { max: 1500 })
    if (!DATE.test(str(e.date)) || Number.isNaN(Date.parse(e.date))) err(w, `"date" must look like 2025-01-31`)
    if (typeof e.published !== "boolean") err(w, `"published" must be true or false`)
    if (str(e.link) && (placeholder(e.link) || !/^https:\/\//i.test(e.link))) err(w, `"link" must start with https://`)
    if (str(e.videoSlug) && !(lib.videos ?? []).some((v) => v.slug === e.videoSlug)) err(w, `"videoSlug" "${e.videoSlug}" does not match any video slug`)
    const photos = Array.isArray(e.photos) ? e.photos : []
    if (photos.length < 1) err(w, `needs at least 1 photo (the main photo)`)
    if (photos.length > LIMITS.maxPhotos) err(w, `has ${photos.length} photos. The brief allows 1 main photo plus up to 4 more (${LIMITS.maxPhotos} in total)`)
    photos.forEach((p, k) => {
      const pw = `${w} photos[${k}]`
      checkFile(pw, "file", str(p.file), { exts: [".jpg", ".jpeg"], minLongSide: LIMITS.photoMinLongSide, maxMB: LIMITS.imageMB })
      checkText(pw, "caption", p.caption, { required: false, max: 200 })
      if (p.permission !== true) err(pw, `"permission" must be true. Written permission is needed before any photo goes online`)
      if (placeholder(p.permissionNote) || str(p.permissionNote).length < 8) err(pw, `"permissionNote" must say who gave permission and when`)
      else if (!/written/i.test(p.permissionNote)) err(pw, `"permissionNote" must say the permission was written (e.g. "Organiser gave written permission, 4 March 2025")`)
      if (typeof p.showsMinors !== "boolean") err(pw, `"showsMinors" must be true or false`)
      if (p.showsMinors === true) {
        if (str(p.consentNote).length < 8 || placeholder(p.consentNote)) err(pw, `"consentNote" must record school AND parental consent when the photo shows children or students`)
        if (p.facesProtected !== true) err(pw, `"facesProtected" must be true: faces must be blurred or turned away in photos of children`)
      }
    })
  })
  return errors
}

const MIME = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".mp4": "video/mp4" }

async function importAll(lib, dry) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  const email = process.env.ADMIN_EMAIL
  const password = process.env.ADMIN_PASSWORD
  if (!url || !anon || !email || !password) {
    console.error("Missing env vars. Put NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, ADMIN_EMAIL and ADMIN_PASSWORD in .env.local and run:\n  node --env-file=.env.local scripts/content.mjs import")
    process.exit(1)
  }
  const state = existsSync(STATE) ? JSON.parse(readFileSync(STATE, "utf8")) : {}
  state.videos ??= {}; state.engagements ??= {}; state.uploads ??= {}
  const base = `${url}/functions/v1/make-server-626492fc`

  const { createClient } = await import("@supabase/supabase-js")
  const sb = createClient(url, anon)
  const { data, error } = await sb.auth.signInWithPassword({ email, password })
  if (error) { console.error("Could not sign in as admin:", error.message); process.exit(1) }
  const headers = { Authorization: `Bearer ${anon}`, "x-user-token": data.session.access_token }

  const api = async (path, method, body) => {
    const res = await fetch(base + path, { method, headers: { ...headers, "Content-Type": "application/json" }, body: JSON.stringify(body) })
    const j = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(`${method} ${path}: ${j.error || res.status}`)
    return j
  }
  const upload = async (rel) => {
    if (!rel) return ""
    const path = join(MEDIA, rel)
    const key = `${rel}:${statSync(path).size}:${statSync(path).mtimeMs}`
    if (state.uploads[key]) return state.uploads[key]
    const form = new FormData()
    form.append("file", new Blob([readFileSync(path)], { type: MIME[extname(rel).toLowerCase()] }), rel.split("/").pop())
    const res = await fetch(`${base}/admin/upload`, { method: "POST", headers, body: form })
    const j = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(`upload ${rel}: ${j.error || res.status}`)
    state.uploads[key] = j.url
    return j.url
  }
  const save = () => writeFileSync(STATE, JSON.stringify(state, null, 2))

  for (const v of lib.videos ?? []) {
    console.log(`${dry ? "[dry] " : ""}video  ${v.slug}`)
    if (dry) continue
    const body = {
      title: v.title, description: v.description ?? "", videoSource: v.source, videoUrl: v.source === "link" ? v.url : "",
      videoFileUrl: v.source === "upload" ? await upload(v.file) : "", thumbUrl: await upload(v.cover), category: v.category,
      eventDate: v.date, featured: v.featured, status: v.published ? "published" : "draft",
    }
    const id = state.videos[v.slug]
    const r = id ? await api(`/admin/videos/${id}`, "PUT", body) : await api("/admin/videos", "POST", body)
    state.videos[v.slug] = r.doc.id; save()
  }
  for (const e of lib.engagements ?? []) {
    console.log(`${dry ? "[dry] " : ""}event  ${e.slug} (${e.photos.length} photo${e.photos.length === 1 ? "" : "s"})`)
    if (dry) continue
    const photos = []
    for (const p of e.photos) photos.push({ url: await upload(p.file), caption: p.caption ?? "" })
    const body = {
      name: e.name, organiser: e.organiser, eventDate: e.date, location: e.location, role: e.role, topic: e.topic, description: e.description,
      photos, videoId: e.videoSlug ? state.videos[e.videoSlug] ?? "" : "", link: e.link ?? "", status: e.published ? "published" : "draft",
    }
    const id = state.engagements[e.slug]
    const r = id ? await api(`/admin/engagements/${id}`, "PUT", body) : await api("/admin/engagements", "POST", body)
    state.engagements[e.slug] = r.doc.id; save()
  }
  console.log(dry ? "Dry run finished. Nothing was uploaded." : "Done. The Resources page refreshes within a minute.")
}

const [cmd, ...flags] = process.argv.slice(2)
if (cmd !== "check" && cmd !== "import") { console.log("Usage: node scripts/content.mjs check | import [--dry]"); process.exit(cmd ? 1 : 0) }
if (!existsSync(LIB)) { console.error(`Cannot find ${relative(process.cwd(), LIB)}`); process.exit(1) }
let lib
try { lib = JSON.parse(readFileSync(LIB, "utf8")) } catch (e) { console.error(`library.json is not valid JSON: ${e.message}`); process.exit(1) }
const problems = validate(lib)
if (problems.length) {
  console.error(`\n${problems.length} problem${problems.length === 1 ? "" : "s"} found. Nothing was imported.\n`)
  for (const p of problems) console.error(`  x ${p}`)
  console.error("\nFix these in content/library.json and run again. Rules: content/README.md\n")
  process.exit(1)
}
const nV = (lib.videos ?? []).length, nE = (lib.engagements ?? []).length
console.log(`All rules passed: ${nV} video${nV === 1 ? "" : "s"}, ${nE} event${nE === 1 ? "" : "s"}.`)
if (cmd === "import") await importAll(lib, flags.includes("--dry"))
