"use client";
import { useState } from "react";
import { Button, Modal } from "../ui";
import type { RawArticle, RawDownload, RawEngagement, RawVideo } from "@/lib/library";
import { call } from "./api";
import { Field, FileField, PhotosField, Switch, input } from "./fields";

const day = (iso?: string) => (iso ? iso.slice(0, 10) : "");
const CATS: [string, string][] = [["talk", "Talk or keynote"], ["interview", "Interview or podcast"], ["teaching", "Teaching"], ["event", "Event highlights"], ["other", "Other"]];

function Shell({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  return (
    <Modal open={open} onClose={onClose} label={title}>
      <div className="p-6 pt-16 sm:p-8 sm:pt-14">
        <h3 className="font-serif text-4xl text-forest">{title}</h3>
        {children}
      </div>
    </Modal>
  );
}

function SaveBar({ saving, error, published }: { saving: boolean; error: string; published: boolean }) {
  return (
    <div className="mt-8">
      {error && <p className="mb-4 rounded-2xl bg-red-50 p-4 text-sm text-red-800" role="alert">{error}</p>}
      <Button type="submit" disabled={saving}>{saving ? "Saving…" : published ? "Save and publish" : "Save as draft"}</Button>
    </div>
  );
}

export function VideoEditor({ open, item, onClose, onSaved }: { open: boolean; item: RawVideo | null; onClose: () => void; onSaved: () => void }) {
  const [v, setV] = useState(() => ({
    title: item?.title ?? "", description: item?.description ?? "", videoSource: item?.videoSource ?? "link", videoUrl: item?.videoUrl ?? "",
    videoFileUrl: item?.videoFileUrl ?? "", thumbUrl: item?.thumbUrl ?? "", category: item?.category ?? "talk", eventDate: day(item?.eventDate),
    featured: item?.featured ?? false, status: item?.status ?? "published",
  }));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => setV((x) => ({ ...x, [k]: val }));

  async function save(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError("");
    try {
      await call(item ? `/admin/videos/${item.id}` : "/admin/videos", { method: item ? "PUT" : "POST", body: v });
      onSaved();
    } catch (err) { setError(err instanceof Error ? err.message : "Could not save."); } finally { setSaving(false); }
  }

  return (
    <Shell open={open} onClose={onClose} title={item ? "Edit video" : "Add a video"}>
      <form onSubmit={save} className="mt-6 grid gap-5">
        <Field label="Title"><input required value={v.title} onChange={(e) => set("title", e.target.value)} className={input} /></Field>
        <Field label="Description" hint="One or two sentences shown under the video."><textarea rows={3} value={v.description} onChange={(e) => set("description", e.target.value)} className={input} /></Field>
        <div>
          <span className="mb-1.5 block text-sm font-medium text-forest">How do you want to add the video?</span>
          <div className="flex flex-wrap gap-2">
            {([["link", "Paste a YouTube or Vimeo link"], ["upload", "Upload a video file"]] as const).map(([k, l]) => <button key={k} type="button" aria-pressed={v.videoSource === k} onClick={() => set("videoSource", k)} className={`rounded-full border px-4 py-2.5 text-sm transition ${v.videoSource === k ? "border-forest bg-forest text-ivory" : "border-gold/40 text-forest hover:border-forest"}`}>{l}</button>)}
          </div>
        </div>
        {v.videoSource === "link"
          ? <Field label="Video link" hint="For example https://www.youtube.com/watch?v=… or https://vimeo.com/…"><input value={v.videoUrl} onChange={(e) => set("videoUrl", e.target.value)} placeholder="https://" className={input} /></Field>
          : <FileField label="Video file" kind="video" accept="video/mp4,video/webm,video/quicktime" value={v.videoFileUrl} onChange={(u) => set("videoFileUrl", u)} hint="MP4 works best, up to 50 MB. For longer videos paste a YouTube or Vimeo link." />}
        <FileField label="Cover image (optional)" kind="image" accept="image/jpeg,image/png,image/webp" value={v.thumbUrl} onChange={(u) => set("thumbUrl", u)} hint="YouTube covers are picked up automatically. Recommended for Vimeo and uploaded files." />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Category"><select value={v.category} onChange={(e) => set("category", e.target.value)} className={input}>{CATS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Field>
          <Field label="Date"><input type="date" value={v.eventDate} onChange={(e) => set("eventDate", e.target.value)} className={input} /></Field>
        </div>
        <Switch on={v.featured} onChange={(x) => set("featured", x)} label="Feature this video" hint="Featured videos appear first." />
        <Switch on={v.status === "published"} onChange={(x) => set("status", x ? "published" : "draft")} label="Show on the website" hint={v.status === "published" ? "Visitors can see this video." : "Saved as a draft. Hidden from visitors."} />
        <SaveBar saving={saving} error={error} published={v.status === "published"} />
      </form>
    </Shell>
  );
}

export function EngagementEditor({ open, item, videos, onClose, onSaved }: { open: boolean; item: RawEngagement | null; videos: RawVideo[]; onClose: () => void; onSaved: () => void }) {
  const [v, setV] = useState(() => ({
    name: item?.name ?? "", organiser: item?.organiser ?? "", eventDate: day(item?.eventDate), location: item?.location ?? "", role: item?.role ?? "",
    topic: item?.topic ?? "", description: item?.description ?? "", photos: item?.photos ?? [], videoId: item?.videoId ?? "", link: item?.link ?? "", status: item?.status ?? "published",
  }));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => setV((x) => ({ ...x, [k]: val }));

  async function save(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError("");
    try {
      await call(item ? `/admin/engagements/${item.id}` : "/admin/engagements", { method: item ? "PUT" : "POST", body: v });
      onSaved();
    } catch (err) { setError(err instanceof Error ? err.message : "Could not save."); } finally { setSaving(false); }
  }

  return (
    <Shell open={open} onClose={onClose} title={item ? "Edit speaking event" : "Add a speaking event"}>
      <form onSubmit={save} className="mt-6 grid gap-5">
        <Field label="Event name"><input required value={v.name} onChange={(e) => set("name", e.target.value)} className={input} /></Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Organiser"><input required value={v.organiser} onChange={(e) => set("organiser", e.target.value)} className={input} /></Field>
          <Field label="Date"><input required type="date" value={v.eventDate} onChange={(e) => set("eventDate", e.target.value)} className={input} /></Field>
          <Field label="Location"><input value={v.location} onChange={(e) => set("location", e.target.value)} placeholder="City, country or Online" className={input} /></Field>
          <Field label="Lisa's role"><input value={v.role} onChange={(e) => set("role", e.target.value)} placeholder="Keynote speaker, Panellist…" className={input} /></Field>
        </div>
        <Field label="Topic"><input value={v.topic} onChange={(e) => set("topic", e.target.value)} className={input} /></Field>
        <Field label="Description"><textarea rows={4} value={v.description} onChange={(e) => set("description", e.target.value)} className={input} /></Field>
        <PhotosField photos={v.photos} onChange={(p) => set("photos", p)} />
        <Field label="Related video (optional)" hint="Choose one of the videos you have added."><select value={v.videoId} onChange={(e) => set("videoId", e.target.value)} className={input}><option value="">None</option>{videos.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}</select></Field>
        <Field label="Event link (optional)"><input value={v.link} onChange={(e) => set("link", e.target.value)} placeholder="https://" className={input} /></Field>
        <Switch on={v.status === "published"} onChange={(x) => set("status", x ? "published" : "draft")} label="Show on the website" hint={v.status === "published" ? "Visitors can see this event." : "Saved as a draft. Hidden from visitors."} />
        <SaveBar saving={saving} error={error} published={v.status === "published"} />
      </form>
    </Shell>
  );
}

export function ArticleEditor({ open, item, onClose, onSaved }: { open: boolean; item: RawArticle | null; onClose: () => void; onSaved: () => void }) {
  const [v, setV] = useState(() => ({
    title: item?.title ?? "", summary: item?.summary ?? "", body: item?.body ?? "", coverUrl: item?.coverUrl ?? "", status: item?.status ?? "published",
  }));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => setV((x) => ({ ...x, [k]: val }));

  async function save(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError("");
    try {
      await call(item ? `/admin/articles/${item.id}` : "/admin/articles", { method: item ? "PUT" : "POST", body: v });
      onSaved();
    } catch (err) { setError(err instanceof Error ? err.message : "Could not save."); } finally { setSaving(false); }
  }

  return (
    <Shell open={open} onClose={onClose} title={item ? "Edit article" : "Add an article"}>
      <form onSubmit={save} className="mt-6 grid gap-5">
        <Field label="Title"><input required maxLength={160} value={v.title} onChange={(e) => set("title", e.target.value)} className={input} /></Field>
        <Field label="Summary" hint="A short introduction shown on the Resources page."><textarea required maxLength={500} rows={3} value={v.summary} onChange={(e) => set("summary", e.target.value)} className={input} /></Field>
        <Field label="Article text" hint="Plain text; separate paragraphs with blank lines."><textarea required maxLength={20000} rows={12} value={v.body} onChange={(e) => set("body", e.target.value)} className={input} /></Field>
        <FileField label="Cover image (optional)" kind="image" accept="image/jpeg,image/png,image/webp" value={v.coverUrl} onChange={(url) => set("coverUrl", url)} />
        <Switch on={v.status === "published"} onChange={(published) => set("status", published ? "published" : "draft")} label="Show on the website" hint={v.status === "published" ? "Visitors can read this article." : "Saved as a draft. Hidden from visitors."} />
        <SaveBar saving={saving} error={error} published={v.status === "published"} />
      </form>
    </Shell>
  );
}

export function DownloadEditor({ open, item, onClose, onSaved }: { open: boolean; item: RawDownload | null; onClose: () => void; onSaved: () => void }) {
  const [v, setV] = useState(() => ({
    title: item?.title ?? "", description: item?.description ?? "", fileUrl: item?.fileUrl ?? "", status: item?.status ?? "published",
  }));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => setV((x) => ({ ...x, [k]: val }));

  async function save(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError("");
    try {
      await call(item ? `/admin/downloads/${item.id}` : "/admin/downloads", { method: item ? "PUT" : "POST", body: v });
      onSaved();
    } catch (err) { setError(err instanceof Error ? err.message : "Could not save."); } finally { setSaving(false); }
  }

  return (
    <Shell open={open} onClose={onClose} title={item ? "Edit download" : "Add a download"}>
      <form onSubmit={save} className="mt-6 grid gap-5">
        <Field label="Title"><input required maxLength={160} value={v.title} onChange={(e) => set("title", e.target.value)} className={input} /></Field>
        <Field label="Description"><textarea required maxLength={500} rows={3} value={v.description} onChange={(e) => set("description", e.target.value)} className={input} /></Field>
        <FileField label="PDF material" kind="document" accept="application/pdf,.pdf" value={v.fileUrl} onChange={(url) => set("fileUrl", url)} hint="Upload a PDF up to 20 MB." />
        <Switch on={v.status === "published"} onChange={(published) => set("status", published ? "published" : "draft")} label="Show on the website" hint={v.status === "published" ? "Visitors can download this file." : "Saved as a draft. Hidden from visitors."} />
        <SaveBar saving={saving} error={error} published={v.status === "published"} />
      </form>
    </Shell>
  );
}
