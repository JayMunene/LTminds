"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Button, Icon, Logo } from "../ui";
import { ApiError, call, getAdminLibrary, refreshSite } from "./api";
import { EngagementEditor, VideoEditor } from "./Editors";
import { Field, input } from "./fields";
import { FUNCTION_URL, anonHeaders, supabase } from "@/lib/supabase";
import { SITE_IMAGES } from "@/lib/media";
import { parseVideoUrl } from "@/lib/video";
import { CATEGORY_LABELS, type RawEngagement, type RawVideo } from "@/lib/library";

type Phase = "loading" | "setup" | "login" | "in";

function AuthCard({ phase, onDone }: { phase: "setup" | "login"; onDone: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function signIn() {
    const { error: e } = await supabase().auth.signInWithPassword({ email, password });
    if (e) throw new Error("Email or password is not correct.");
    try { await call("/admin/whoami"); } catch { await supabase().auth.signOut(); throw new Error("This account does not have admin access."); }
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault(); setBusy(true); setError("");
    try {
      if (phase === "setup") {
        const res = await fetch(`${FUNCTION_URL}/setup`, { method: "POST", headers: { ...anonHeaders, "Content-Type": "application/json" }, body: JSON.stringify({ email, password, code }) });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Setup failed.");
      }
      await signIn();
      onDone();
    } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); } finally { setBusy(false); }
  }

  return (
    <div className="relative grid min-h-dvh place-items-center bg-forest p-4 sm:p-5">
      <Image src={SITE_IMAGES.leaves} alt="" fill sizes="100vw" className="object-cover opacity-20 mix-blend-luminosity" priority />
      <form onSubmit={submit} className="relative w-full max-w-md rounded-[2rem] bg-ivory p-6 shadow-2xl sm:p-10" style={{ animation: "pop .6s" }}>
        <Logo />
        <p className="eyebrow mt-8">{phase === "setup" ? "First-time setup" : "Admin"}</p>
        <h1 className="mt-2 font-serif text-3xl leading-tight text-forest sm:text-4xl">{phase === "setup" ? "Create your admin account" : "Welcome back"}</h1>
        <p className="mt-2 text-sm text-muted">{phase === "setup" ? "This is only needed once. You will need the setup code you chose when connecting the backend." : "Sign in to manage videos and speaking events."}</p>
        <div className="mt-7 grid gap-4">
          <Field label="Email"><input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} /></Field>
          <Field label="Password" hint={phase === "setup" ? "At least 10 characters." : undefined}><input type="password" required minLength={phase === "setup" ? 10 : 1} autoComplete={phase === "setup" ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} className={input} /></Field>
          {phase === "setup" && <Field label="Setup code"><input required autoComplete="off" autoCapitalize="none" spellCheck={false} value={code} onChange={(e) => setCode(e.target.value)} className={input} /></Field>}
        </div>
        {error && <p className="mt-4 rounded-2xl bg-red-50 p-4 text-sm text-red-800" role="alert">{error}</p>}
        <div className="mt-6"><Button type="submit" disabled={busy} className="w-full">{busy ? "Please wait…" : phase === "setup" ? "Create account" : "Sign in"}</Button></div>
        <a href="/" className="mt-5 block text-center text-sm text-muted underline">Back to the website</a>
      </form>
    </div>
  );
}

const Badge = ({ published }: { published: boolean }) => <span className={`rounded-full px-3 py-1 text-xs font-medium ${published ? "bg-tint text-forest" : "bg-gold/20 text-gold-text"}`}>{published ? "Published" : "Draft"}</span>;

function DeleteButton({ onDelete }: { onDelete: () => Promise<void> }) {
  const [ask, setAsk] = useState(false);
  const [busy, setBusy] = useState(false);
  if (!ask) return <button onClick={() => setAsk(true)} className="rounded-full px-4 py-2 text-sm text-muted underline">Delete</button>;
  return (
    <span className="flex items-center gap-2 text-sm">
      <button disabled={busy} onClick={async () => { setBusy(true); await onDelete(); }} className="rounded-full bg-red-700 px-4 py-2 text-ivory disabled:opacity-50">{busy ? "Deleting…" : "Yes, delete"}</button>
      <button onClick={() => setAsk(false)} className="px-2 py-2 text-muted underline">Cancel</button>
    </span>
  );
}

function Dashboard({ onSignOut }: { onSignOut: () => void }) {
  const [tab, setTab] = useState<"videos" | "engagements">("videos");
  const [lib, setLib] = useState<{ videos: RawVideo[]; engagements: RawEngagement[] } | null>(null);
  const [loadError, setLoadError] = useState("");
  const [editing, setEditing] = useState<{ kind: "video" | "engagement"; item: RawVideo | RawEngagement | null } | null>(null);
  const [toast, setToast] = useState("");

  const load = useCallback(async () => {
    try { setLib(await getAdminLibrary()); setLoadError(""); }
    catch (e) { if (e instanceof ApiError && e.status === 401) onSignOut(); else setLoadError("Could not load your library. Check that the Supabase function is deployed."); }
  }, [onSignOut]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 4500); return () => clearTimeout(t); }, [toast]);

  const saved = async (msg: string) => { setEditing(null); setToast(msg); await load(); await refreshSite(); };
  const remove = async (kind: "videos" | "engagements", id: string) => { try { await call(`/admin/${kind}/${id}`, { method: "DELETE" }); await saved("Deleted."); } catch (e) { setToast(e instanceof Error ? e.message : "Could not delete."); } };

  const items = lib ? (tab === "videos" ? lib.videos : lib.engagements) : [];
  return (
    <div className="min-h-dvh bg-beige">
      <header className="sticky top-0 z-40 border-b border-gold/30 bg-ivory/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Logo />
          <div className="flex items-center gap-2 text-sm">
            <a href="/resources" target="_blank" rel="noopener noreferrer" className="hidden rounded-full px-4 py-2.5 text-muted transition hover:text-forest sm:block">View website <span aria-hidden>↗</span></a>
            <button onClick={async () => { await supabase().auth.signOut(); onSignOut(); }} className="rounded-full border border-forest/30 px-4 py-2.5 text-forest transition hover:bg-forest hover:text-ivory">Sign out</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-24 pt-10 sm:px-6">
        <p className="eyebrow">Admin</p>
        <h1 className="mt-2 font-serif text-5xl text-forest sm:text-6xl">Your library</h1>
        <p className="mt-3 max-w-xl text-muted">Add videos and speaking events. Anything marked as published appears on the Resources page within moments.</p>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 flex-wrap gap-2" role="tablist">
            {([["videos", "Videos", lib?.videos.length], ["engagements", "Speaking events", lib?.engagements.length]] as const).map(([k, l, n]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`max-w-full rounded-full border px-3 py-2.5 text-sm transition sm:px-5 ${tab === k ? "border-forest bg-forest text-ivory" : "border-gold/40 bg-ivory text-forest hover:border-forest"}`}>{l}{typeof n === "number" ? ` (${n})` : ""}</button>
            ))}
          </div>
          <Button onClick={() => setEditing({ kind: tab === "videos" ? "video" : "engagement", item: null })}>{tab === "videos" ? "Add a video" : "Add a speaking event"}</Button>
        </div>

        {loadError && <p className="mt-6 rounded-2xl bg-red-50 p-4 text-sm text-red-800" role="alert">{loadError}</p>}
        {!lib && !loadError && <p className="mt-10 text-muted">Loading…</p>}
        {lib && items.length === 0 && (
          <div className="mt-8 rounded-[2rem] border border-dashed border-gold/60 bg-ivory p-10 text-center">
            <p className="font-serif text-3xl text-forest">{tab === "videos" ? "No videos yet" : "No speaking events yet"}</p>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted">{tab === "videos" ? "Paste a YouTube or Vimeo link, or upload a file, to share your first video." : "Add a past talk or conference with its date and photos."}</p>
          </div>
        )}

        <ul className="mt-8 grid gap-4">
          {tab === "videos" && lib?.videos.map((v) => {
            const thumb = v.thumbUrl || parseVideoUrl(v.videoUrl)?.thumb;
            return (
              <li key={v.id} className="flex flex-col gap-4 rounded-[1.75rem] border border-gold/30 bg-ivory p-4 sm:flex-row sm:items-center">
                <span className="relative block aspect-video w-full shrink-0 overflow-hidden rounded-2xl bg-forest sm:w-44">{thumb ? <Image src={thumb} alt="" fill sizes="176px" className="object-cover" /> : <span className="grid size-full place-items-center text-gold-light"><Icon name="video" className="size-8" /></span>}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2"><Badge published={v.status === "published"} />{v.featured && <span className="rounded-full bg-gold-light px-3 py-1 text-xs font-medium text-deep">Featured</span>}</div>
                  <p className="mt-2 font-serif text-2xl text-forest">{v.title}</p>
                  <p className="text-xs text-muted">{CATEGORY_LABELS[v.category] ?? "Other"}{v.eventDate ? ` · ${new Date(v.eventDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}` : ""}</p>
                </div>
                <div className="flex items-center gap-1"><button onClick={() => setEditing({ kind: "video", item: v })} className="rounded-full border border-forest/30 px-5 py-2 text-sm text-forest transition hover:bg-forest hover:text-ivory">Edit</button><DeleteButton onDelete={() => remove("videos", v.id)} /></div>
              </li>
            );
          })}
          {tab === "engagements" && lib?.engagements.map((e) => (
            <li key={e.id} className="flex flex-col gap-4 rounded-[1.75rem] border border-gold/30 bg-ivory p-4 sm:flex-row sm:items-center">
              <span className="relative block aspect-video w-full shrink-0 overflow-hidden rounded-2xl bg-forest sm:w-44">{e.photos[0] ? <Image src={e.photos[0].url} alt="" fill sizes="176px" className="object-cover" /> : <span className="grid size-full place-items-center text-gold-light"><Icon name="leaf" className="size-8" /></span>}</span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2"><Badge published={e.status === "published"} /><span className="text-xs text-muted">{e.photos.length} photo{e.photos.length === 1 ? "" : "s"}</span></div>
                <p className="mt-2 font-serif text-2xl text-forest">{e.name}</p>
                <p className="text-xs text-muted">{e.organiser} · {new Date(e.eventDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}{e.location ? ` · ${e.location}` : ""}</p>
              </div>
              <div className="flex items-center gap-1"><button onClick={() => setEditing({ kind: "engagement", item: e })} className="rounded-full border border-forest/30 px-5 py-2 text-sm text-forest transition hover:bg-forest hover:text-ivory">Edit</button><DeleteButton onDelete={() => remove("engagements", e.id)} /></div>
            </li>
          ))}
        </ul>
      </main>

      {editing?.kind === "video" && <VideoEditor key={editing.item?.id ?? "new"} open item={editing.item as RawVideo | null} onClose={() => setEditing(null)} onSaved={() => saved("Saved. It will appear on the website within moments.")} />}
      {editing?.kind === "engagement" && <EngagementEditor key={editing.item?.id ?? "new"} open item={editing.item as RawEngagement | null} videos={lib?.videos ?? []} onClose={() => setEditing(null)} onSaved={() => saved("Saved. It will appear on the website within moments.")} />}
      {toast && <div role="status" className="fixed bottom-6 left-1/2 z-[120] -translate-x-1/2 rounded-full bg-deep px-6 py-3 text-sm text-ivory shadow-2xl" style={{ animation: "pop .4s" }}>{toast}</div>}
    </div>
  );
}

export default function AdminApp() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [problem, setProblem] = useState("");

  const decide = useCallback(async () => {
    try {
      const { data } = await supabase().auth.getSession();
      if (data.session) {
        try { await call("/admin/whoami"); setPhase("in"); return; } catch { await supabase().auth.signOut(); }
      }
      const res = await fetch(`${FUNCTION_URL}/setup/status`, { headers: anonHeaders });
      if (!res.ok) throw new Error("status");
      setPhase((await res.json()).needsSetup ? "setup" : "login");
    } catch {
      setProblem("The admin service is not reachable yet. Deploy the Supabase edge function from the Make settings page, then reload.");
      setPhase("login");
    }
  }, []);
  useEffect(() => { decide(); }, [decide]);

  if (phase === "loading") return <div className="grid min-h-dvh place-items-center bg-forest text-ivory/70">Loading…</div>;
  if (phase === "in") return <Dashboard onSignOut={() => { setProblem(""); decide(); }} />;
  return (
    <>
      <AuthCard phase={phase} onDone={() => setPhase("in")} />
      {problem && <p role="alert" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md rounded-2xl bg-red-50 p-4 text-sm text-red-800 shadow-xl">{problem}</p>}
    </>
  );
}
