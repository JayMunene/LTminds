"use client";
import Image from "next/image";
import { useId, useState, type ReactNode } from "react";
import { Icon } from "../ui";
import { call } from "./api";

export const input = "w-full rounded-2xl border border-gold/40 bg-ivory px-4 py-3.5 text-base text-ink outline-none transition placeholder:text-muted/60 focus:border-forest focus:ring-4 focus:ring-forest/10";

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block text-sm text-forest">
      <span className="mb-1.5 block font-medium">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function Switch({ on, onChange, label, hint }: { on: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className="flex w-full items-center justify-between gap-4 rounded-2xl border border-gold/40 px-4 py-3.5 text-left transition hover:border-forest">
      <span><span className="block text-sm font-medium text-forest">{label}</span>{hint && <span className="block text-xs text-muted">{hint}</span>}</span>
      <span className={`relative h-7 w-12 shrink-0 rounded-full transition ${on ? "bg-forest" : "bg-gold/40"}`}><span className={`absolute top-1 size-5 rounded-full bg-ivory transition-all ${on ? "left-6" : "left-1"}`} /></span>
    </button>
  );
}

export function useUpload() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function upload(file: File): Promise<string | null> {
    setBusy(true); setError("");
    try {
      const form = new FormData();
      form.append("file", file);
      return (await call<{ url: string }>("/admin/upload", { method: "POST", form })).url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
      return null;
    } finally { setBusy(false); }
  }
  return { upload, busy, error };
}

export function FileField({ label, hint, accept, value, onChange, kind }: { label: string; hint?: string; accept: string; value: string; onChange: (url: string) => void; kind: "image" | "video" | "document" }) {
  const id = useId();
  const { upload, busy, error } = useUpload();
  return (
    <div className="text-sm text-forest">
      <span className="mb-1.5 block font-medium">{label}</span>
      <div className="flex items-center gap-4 rounded-2xl border border-dashed border-gold/60 p-3">
        {value && kind === "image" && <span className="relative block size-20 shrink-0 overflow-hidden rounded-xl bg-tint"><Image src={value} alt="" fill sizes="80px" className="object-cover" /></span>}
        {value && kind === "video" && <span className="grid size-20 shrink-0 place-items-center rounded-xl bg-tint text-forest"><Icon name="video" className="size-7" /></span>}
        {value && kind === "document" && <span className="grid size-20 shrink-0 place-items-center rounded-xl bg-tint text-xs font-semibold tracking-widest text-forest">PDF</span>}
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-muted">{busy ? "Uploading…" : value ? "File added" : "No file chosen"}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <label htmlFor={id} className="cursor-pointer rounded-full border border-forest/30 px-4 py-2 text-xs font-medium text-forest transition hover:bg-forest hover:text-ivory">{value ? "Replace" : "Choose file"}</label>
            {value && <button type="button" onClick={() => onChange("")} className="rounded-full px-3 py-2 text-xs text-muted underline">Remove</button>}
          </div>
          <input id={id} type="file" accept={accept} className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) { const url = await upload(f); if (url) onChange(url); } }} />
        </div>
      </div>
      {error && <p className="mt-1.5 text-xs text-red-700" role="alert">{error}</p>}
      {hint && !error && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function PhotosField({ photos, onChange }: { photos: { url: string; caption: string }[]; onChange: (p: { url: string; caption: string }[]) => void }) {
  const id = useId();
  const { upload, busy, error } = useUpload();
  const move = (i: number, d: number) => { const n = [...photos]; const j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; onChange(n); };
  return (
    <div className="text-sm text-forest">
      <span className="mb-1.5 block font-medium">Photos</span>
      <p className="mb-3 text-xs text-muted">The first photo is the main one. Please only add photos you have permission to publish.</p>
      <ul className="space-y-3">
        {photos.map((p, i) => (
          <li key={p.url} className="flex items-start gap-3 rounded-2xl border border-gold/40 p-3">
            <span className="relative block size-20 shrink-0 overflow-hidden rounded-xl bg-tint"><Image src={p.url} alt="" fill sizes="80px" className="object-cover" /></span>
            <div className="min-w-0 flex-1">
              <input value={p.caption} onChange={(e) => onChange(photos.map((x, k) => (k === i ? { ...x, caption: e.target.value } : x)))} placeholder="Caption (optional)" className={`${input} !py-2.5 !text-sm`} />
              <div className="mt-2 flex flex-wrap gap-1 text-xs">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="rounded-full border border-forest/20 px-3 py-1.5 disabled:opacity-30">Move up</button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === photos.length - 1} className="rounded-full border border-forest/20 px-3 py-1.5 disabled:opacity-30">Move down</button>
                <button type="button" onClick={() => onChange(photos.filter((_, k) => k !== i))} className="rounded-full px-3 py-1.5 text-muted underline">Remove</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <label htmlFor={id} className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full border border-forest/30 px-5 py-2.5 text-sm font-medium text-forest transition hover:bg-forest hover:text-ivory">{busy ? "Uploading…" : "Add photos"}</label>
      <input id={id} type="file" multiple accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={async (e) => {
        const files = Array.from(e.target.files ?? []); e.target.value = "";
        let next = photos;
        for (const f of files) { const url = await upload(f); if (url) { next = [...next, { url, caption: "" }]; onChange(next); } }
      }} />
      {error && <p className="mt-1.5 text-xs text-red-700" role="alert">{error}</p>}
    </div>
  );
}
