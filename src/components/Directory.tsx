"use client";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { CLINS, FORMATS, INSURANCE, MODALITIES, SPECIALTIES, type Clin } from "@/data";
import { Link, navigate } from "@/router";
import { SITE_IMAGES } from "@/lib/media";
import { Button, Icon, Reveal } from "./ui";

export function ClinicianCard({ c, i = 0 }: { c: Clin; i?: number }) {
  return (
    <Reveal delay={i * 100}>
      <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_70px_-30px_rgba(31,51,40,.45)]">
        <div className="relative p-4 pb-0">
          <div className="arch relative aspect-[4/4.4] bg-forest">
            {c.img ? <Image src={c.img} alt={`Portrait of ${c.name}`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-[50%_25%] transition-transform duration-[1200ms] group-hover:scale-105" /> : (
              <>
                <Image src={SITE_IMAGES.leaves} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover opacity-60" />
                <div className="absolute inset-0 grid place-items-center"><span className="font-serif text-8xl font-light tracking-widest text-gold-light">{c.name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("")}</span></div>
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-deep/70 px-3 py-1 text-[0.65rem] uppercase tracking-widest text-ivory/80">Portrait to be supplied</span>
              </>
            )}
          </div>
          <span className="absolute right-7 top-8 flex items-center gap-2 rounded-full bg-ivory/95 px-3 py-1.5 text-xs font-medium text-forest shadow backdrop-blur">
            <span className={`size-2 rounded-full ${c.avail.startsWith("Accepting") ? "bg-sage" : "bg-gold"}`} />{c.avail}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-7">
          {c.sample && <span className="mb-3 w-fit rounded-full border border-gold/50 px-2.5 py-0.5 text-[0.62rem] uppercase tracking-widest text-gold-text">Illustrative profile</span>}
          <h3 className="font-serif text-3xl text-forest">{c.name}</h3>
          <p className="mt-1 text-sm text-gold-text">{c.creds}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">{c.focus.map((t) => <span key={t} className="rounded-full bg-tint px-3 py-1 text-xs text-forest">{t}</span>)}</div>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
            {c.formats.map((f) => <span key={f} className="flex items-center gap-1"><Icon name={f === "Video" ? "video" : "pin"} className="size-3.5 text-sage" />{f}</span>)}
            <span>{c.modalities.join(" · ")}</span>
          </p>
          <div className="mt-auto pt-7"><button onClick={() => navigate(`/book?service=intro&c=${c.slug}`)} className="w-full rounded-full bg-forest px-4 py-3.5 text-[0.85rem] font-medium text-ivory transition hover:bg-deep">Book 15m Intro Call</button></div>
        </div>
      </article>
    </Reveal>
  );
}

type Key = "specialty" | "modality" | "format" | "ins";
const FILTERS: { key: Key; label: string; opts: string[] }[] = [
  { key: "specialty", label: "Specialty", opts: SPECIALTIES.map((s) => s.k) },
  { key: "modality", label: "Therapy Modality", opts: MODALITIES },
  { key: "format", label: "Format", opts: FORMATS },
  { key: "ins", label: "Insurance", opts: INSURANCE },
];

function Dropdown({ f, value, onPick }: { f: (typeof FILTERS)[number]; value?: string; onPick: (v?: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  return (
    <div ref={ref} className="shrink-0 lg:relative">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className={`flex items-center gap-2 rounded-full border px-5 py-3 text-sm transition ${value ? "border-forest bg-forest text-ivory" : "border-gold/40 bg-ivory text-forest hover:border-forest"}`}>
        {f.label}<Icon name="chevron" className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul className="absolute inset-x-0 top-full z-30 mt-2 rounded-2xl border border-gold/30 bg-ivory p-2 shadow-2xl lg:inset-x-auto lg:left-0 lg:min-w-64" style={{ animation: "pop .3s" }}>
          {f.opts.map((o) => <li key={o}><button onClick={() => { onPick(value === o ? undefined : o); setOpen(false); }} className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm text-ink transition hover:bg-tint">{o}{value === o && <Icon name="check" className="size-4 text-gold-text" />}</button></li>)}
        </ul>
      )}
    </div>
  );
}

export function Directory({ initial }: { initial?: Partial<Record<Key, string>> }) {
  const [sel, setSel] = useState<Partial<Record<Key, string>>>(initial ?? {});
  useEffect(() => { if (initial) setSel(initial); }, [initial]);
  const list = useMemo(() => CLINS.filter((c) =>
    (!sel.specialty || c.specialties.includes(sel.specialty)) && (!sel.modality || c.modalities.includes(sel.modality)) &&
    (!sel.format || c.formats.includes(sel.format)) && (!sel.ins || c.ins.includes(sel.ins))), [sel]);
  const active = Object.entries(sel).filter(([, v]) => v) as [Key, string][];
  return (
    <div>
      <div className="relative z-20 flex flex-wrap gap-2 sm:gap-2.5">{FILTERS.map((f) => <Dropdown key={f.key} f={f} value={sel[f.key]} onPick={(v) => setSel({ ...sel, [f.key]: v })} />)}</div>
      <div className="mt-5 flex min-h-10 flex-wrap items-center gap-2">
        <span className="text-sm text-muted" aria-live="polite">{list.length} of {CLINS.length} clinicians</span>
        {active.map(([k, v]) => <button key={k} onClick={() => setSel({ ...sel, [k]: undefined })} className="flex items-center gap-2 rounded-full bg-tint px-3.5 py-1.5 text-xs text-forest transition hover:bg-forest hover:text-ivory">{v}<Icon name="close" className="size-3" /></button>)}
        {active.length > 0 && <button onClick={() => setSel({})} className="ml-2 text-sm text-gold-text underline underline-offset-4">Reset Filters</button>}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((c, i) => <ClinicianCard key={c.slug} c={c} i={i} />)}</div>
      {list.length === 0 && (
        <div className="mt-8 rounded-[2rem] border border-dashed border-gold/50 p-10 text-center sm:p-14">
          <p className="font-serif text-4xl text-forest">No exact match yet.</p>
          <p className="mx-auto mt-3 max-w-md text-muted">Loosen a filter, or book an intro call and we will match you personally.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><Button variant="ghost" onClick={() => setSel({})} icon={false}>Reset Filters</Button><Button onClick={() => navigate("/book?service=intro")}>Request a match</Button></div>
        </div>
      )}
    </div>
  );
}

export { Link };
