"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Contact from "../components/Contact";
import { Button, Icon, PageHeader } from "../components/ui";
import { CLINS, SERVICES, type Track } from "@/data";
import { useSearchParams } from "next/navigation";

const TIMES = ["9:00am", "10:00am", "11:00am", "12:00pm", "2:00pm", "3:00pm", "4:00pm"];
const STEPS = ["Therapy or Coaching", "Clinician & Time Slot", "Insurance & Confirmation"];
const TRACKS: [Track, string, string][] = [["therapy", "Therapy", "Individual or couples psychological care"], ["coaching", "Coaching", "Forward-looking growth, mindset and leadership"]];

function Chips({ label, opts, value, onChange }: { label: string; opts: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="sm:col-span-2"><span className="mb-2 block text-sm text-forest">{label}</span><div className="flex flex-wrap gap-2">{opts.map((o) => <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)} className={`rounded-full border px-4 py-2.5 text-sm transition ${value === o ? "border-forest bg-forest text-ivory" : "border-gold/40 text-forest hover:border-forest"}`}>{o}</button>)}</div></div>
  );
}
const field = "w-full rounded-2xl border border-gold/40 bg-ivory px-4 py-3.5 text-base text-ink outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/10";

function openDays() {
  const out: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (out.length < 12) { d.setDate(d.getDate() + 1); if ([2, 3, 4, 5].includes(d.getDay())) out.push(new Date(d)); }
  return out;
}

export default function Book() {
  const params = useSearchParams();
  const pc = params.get("c") ?? "";
  const ps = params.get("service") ?? "";
  const [step, setStep] = useState(pc && ps ? 1 : ps ? 1 : 0);
  const initialSvc = SERVICES.find((x) => x.id === ps);
  const [track, setTrack] = useState<Track | "">(initialSvc ? (initialSvc.track === "both" ? "therapy" : initialSvc.track) : "");
  const [sessionType, setSessionType] = useState("Individual");
  const [mode, setMode] = useState("In person");
  const [whoFor, setWhoFor] = useState("Adult");
  const [service, setService] = useState(SERVICES.some((s) => s.id === ps) ? ps : "");
  const [clin, setClin] = useState(CLINS.some((c) => c.slug === pc) ? pc : "");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [cover, setCover] = useState("");
  const [done, setDone] = useState(false);
  // Computed after mount so server and browser markup always agree (dates depend on the visitor's clock).
  const [days, setDays] = useState<Date[]>([]);
  useEffect(() => setDays(openDays()), []);
  const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", o);
  const svc = SERVICES.find((s) => s.id === service);
  const cl = CLINS.find((c) => c.slug === clin);
  const dd = days.find((d) => d.toDateString() === day);
  const ok = [!!track && !!service, !!clin && !!day && !!time, true][step];

  if (done)
    return (
      <>
        <PageHeader crumb="Book Consultation" eyebrow="Request received" title={<>Thank <em className="text-gold-text">you</em>.</>}>Your request is with LT Minds. We will confirm your time by email, and appointments are confirmed once the required payment is received.</PageHeader>
        <section className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
          <div className="rounded-[2rem] border border-gold/30 p-8" style={{ animation: "pop .6s" }}>
            <span className="grid size-14 place-items-center rounded-full bg-forest text-gold-light"><Icon name="check" className="size-7" /></span>
            <dl className="mt-6 divide-y divide-gold/30 border-y border-gold/30 text-sm">
              {[["Type", track ? (track === "therapy" ? "Therapy" : "Coaching") : undefined], ["Service", svc?.t], ["Clinician", cl?.name], ["Requested time", dd && `${fmt(dd, { weekday: "long", day: "numeric", month: "long" })}, ${time}`], ["Coverage", cover || "Self-pay"]].map(([a, b]) => <div key={a} className="grid gap-1 py-3.5 min-[420px]:grid-cols-[9rem_1fr]"><dt className="text-muted">{a}</dt><dd className="text-forest">{b}</dd></div>)}
            </dl>
          </div>
        </section>
      </>
    );

  return (
    <>
      <PageHeader crumb="Book Consultation" eyebrow="Consultation & intake" title={<>Begin with a <em className="text-gold-text">conversation</em>.</>}>Three short steps. Please do not share health or clinical history in this form.</PageHeader>
      <section className="mx-auto max-w-[1500px] px-5 py-14 md:px-10 sm:py-20">
        <ol className="grid gap-3 sm:grid-cols-3" aria-label="Progress">
          {STEPS.map((t, i) => (
            <li key={t}>
              <button onClick={() => i < step && setStep(i)} disabled={i > step} aria-current={i === step ? "step" : undefined} className="group w-full text-left">
                <span className={`block h-px transition-colors duration-700 ${i <= step ? "bg-forest" : "bg-gold/40"}`} />
                <span className="mt-4 flex items-center gap-3">
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full border font-serif text-lg transition-all duration-500 ${i < step ? "border-forest bg-forest text-ivory" : i === step ? "border-forest text-forest" : "border-gold/50 text-muted"}`}>{i < step ? <Icon name="check" className="size-4" /> : i + 1}</span>
                  <span className={`text-sm ${i === step ? "text-forest" : "text-muted"}`}>{t}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div key={step} className="min-w-0 lg:col-span-8" style={{ animation: "pop .5s" }}>
            {step === 0 && (
              <>
                <h2 className="font-serif text-4xl text-forest sm:text-5xl">Therapy or coaching?</h2>
                <p className="mt-2 text-muted">Not sure? Choose therapy, and we will guide you.</p>
                <div className="mt-8 grid gap-3 min-[560px]:grid-cols-2">
                  {TRACKS.map(([k, t, d]) => (
                    <button key={k} onClick={() => { setTrack(k); if (svc && svc.track !== k && svc.track !== "both") setService(""); }} aria-pressed={track === k} className={`group rounded-3xl border p-6 text-left transition-all duration-300 ${track === k ? "border-forest bg-forest text-ivory" : "border-gold/40 hover:border-forest hover:bg-tint"}`}>
                      <span className="block font-serif text-4xl">{t}</span><span className={`mt-1 block text-sm ${track === k ? "text-ivory/75" : "text-muted"}`}>{d}</span>
                    </button>
                  ))}
                </div>
                {track && (
                  <div key={track} style={{ animation: "pop .5s" }}>
                    <p className="eyebrow mt-10">{track === "therapy" ? "Choose a session" : "Choose a programme"}</p>
                    <div className="mt-4 grid gap-3">
                      {SERVICES.filter((s) => s.track === track || s.track === "both").map((s) => (
                        <button key={s.id} onClick={() => setService(s.id)} aria-pressed={service === s.id} className={`group flex items-center justify-between gap-4 rounded-3xl border p-5 text-left transition-all duration-300 ${service === s.id ? "border-forest bg-forest text-ivory" : "border-gold/40 hover:border-forest hover:bg-tint"}`}>
                          <span><span className="block font-serif text-2xl sm:text-3xl">{s.t}</span><span className={`mt-1 block text-sm ${service === s.id ? "text-ivory/75" : "text-muted"}`}>{s.d}</span></span>
                          <span className={`grid size-8 shrink-0 place-items-center rounded-full border ${service === s.id ? "border-gold-light bg-gold-light text-deep" : "border-gold/50"}`}>{service === s.id && <Icon name="check" className="size-4" />}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
            {step === 1 && (
              <>
                <h2 className="font-serif text-4xl text-forest sm:text-5xl">Choose a clinician and time</h2>
                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {CLINS.map((c) => (
                    <button key={c.slug} onClick={() => setClin(c.slug)} aria-pressed={clin === c.slug} className={`rounded-3xl border p-4 text-left transition-all duration-300 ${clin === c.slug ? "border-forest bg-forest text-ivory" : "border-gold/40 hover:border-forest hover:bg-tint"}`}>
                      <span className="relative grid size-12 place-items-center overflow-hidden rounded-full bg-tint font-serif text-lg text-forest">{c.img ? <Image src={c.img} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-top" /> : c.name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("")}</span>
                      <span className="mt-3 block font-serif text-2xl leading-tight">{c.name}</span>
                      <span className={`mt-1 block text-xs ${clin === c.slug ? "text-gold-light" : "text-gold-text"}`}>{c.avail}</span>
                    </button>
                  ))}
                </div>
                <p className="eyebrow mt-10">Preferred day · Tue–Fri</p>
                <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-2">
                  {days.map((d) => (
                    <button key={d.toDateString()} onClick={() => setDay(d.toDateString())} aria-pressed={day === d.toDateString()} className={`shrink-0 rounded-2xl border px-4 py-3 text-center transition ${day === d.toDateString() ? "border-forest bg-forest text-ivory" : "border-gold/40 hover:border-forest"}`}>
                      <span className="block text-[0.65rem] uppercase tracking-widest opacity-70">{fmt(d, { weekday: "short" })}</span><span className="block font-serif text-3xl leading-none">{fmt(d, { day: "numeric" })}</span><span className="block text-xs opacity-70">{fmt(d, { month: "short" })}</span>
                    </button>
                  ))}
                </div>
                <p className="eyebrow mt-8">Preferred time</p>
                <div className="mt-4 flex flex-wrap gap-2">{TIMES.map((t) => <button key={t} onClick={() => setTime(t)} aria-pressed={time === t} className={`rounded-full border px-5 py-2.5 text-sm transition ${time === t ? "border-forest bg-forest text-ivory" : "border-gold/40 text-forest hover:border-forest"}`}>{t}</button>)}</div>
                <p className="mt-4 text-xs text-muted">Times are requests, confirmed by the practice.</p>
              </>
            )}
            {step === 2 && (
              <form id="intake" onSubmit={(e) => { e.preventDefault(); setDone(true); window.scrollTo({ top: 0 }); }}>
                <h2 className="font-serif text-4xl text-forest sm:text-5xl">Insurance check &amp; confirmation</h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {track === "therapy" ? (
                    <>
                      <Chips label="Session type" opts={["Individual", "Couples"]} value={sessionType} onChange={setSessionType} />
                      <Chips label="Format" opts={["In person", "Google Meet"]} value={mode} onChange={setMode} />
                      <Chips label="Therapy is for" opts={["Adult", "Teen", "Child"]} value={whoFor} onChange={setWhoFor} />
                      <label className="block text-sm text-forest"><span className="mb-1.5 block">Your location (city or country)</span><input required className={field} /></label>
                      <label className="block text-sm text-forest"><span className="mb-1.5 block">How did you hear about LT Minds? <span className="text-muted">(optional)</span></span><input className={field} /></label>
                    </>
                  ) : (
                    <>
                      <label className="block text-sm text-forest sm:col-span-2"><span className="mb-1.5 block">Coaching area</span><select required defaultValue="" className={field}><option value="" disabled>Select</option>{["Personal transformation", "Mindset", "Purpose and direction", "Leadership", "Limiting beliefs"].map((o) => <option key={o}>{o}</option>)}</select></label>
                      <Chips label="Format" opts={["In person", "Online"]} value={mode} onChange={setMode} />
                    </>
                  )}
                  <label className="block text-sm text-forest sm:col-span-2"><span className="mb-1.5 block">Short note <span className="text-muted">(please do not share health history)</span></span><textarea rows={3} className={field} /></label>
                  <label className="block text-sm text-forest sm:col-span-2"><span className="mb-1.5 block">Payment or coverage</span>
                    <select required value={cover} onChange={(e) => setCover(e.target.value)} className={field}><option value="" disabled>Select</option><option>Self-pay (fees shared on enquiry)</option><option>Insurance, out-of-network reimbursement</option><option>Employer or corporate cover</option></select></label>
                  {cover && !cover.startsWith("Self") && <label className="block text-sm text-forest sm:col-span-2"><span className="mb-1.5 block">Insurance provider or employer</span><input required className={field} /></label>}
                  <label className="block text-sm text-forest sm:col-span-2"><span className="mb-1.5 block">Full name</span><input required className={field} /></label>
                  <label className="block text-sm text-forest"><span className="mb-1.5 block">Email</span><input required type="email" className={field} /></label>
                  <label className="block text-sm text-forest"><span className="mb-1.5 block">Phone</span><input required type="tel" className={field} /></label>
                </div>
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
                <label className="mt-6 flex items-start gap-3 text-sm text-muted"><input required type="checkbox" className="mt-1 size-4 shrink-0 accent-forest" /><span>I agree to the <a href="#" className="text-forest underline">Privacy Policy</a> and consent to LT Minds contacting me about this request.</span></label>
              </form>
            )}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {step > 0 && <Button variant="ghost" icon={false} onClick={() => setStep(step - 1)}>Back</Button>}
              {step < 2 ? <Button disabled={!ok} onClick={() => { setStep(step + 1); window.scrollTo({ top: 260, behavior: "smooth" }); }}>Continue</Button> : <button type="submit" form="intake" className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-[0.9rem] font-medium tracking-wide text-ivory transition hover:bg-deep">Confirm request<Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></button>}
            </div>
          </div>

          <aside className="min-w-0 lg:col-span-4">
            <div className="rounded-[2rem] border border-gold/30 bg-beige p-7 lg:sticky lg:top-28">
              <p className="eyebrow">Your request</p>
              <dl className="mt-4 divide-y divide-gold/30 text-sm">
                {[["Type", track ? (track === "therapy" ? "Therapy" : "Coaching") : undefined], ["Service", svc?.t], ["Clinician", cl?.name], ["Time", dd && time ? `${fmt(dd, { weekday: "short", day: "numeric", month: "short" })}, ${time}` : undefined], ["Coverage", cover || undefined]].map(([a, b]) => <div key={a} className="py-3"><dt className="text-xs text-muted">{a}</dt><dd className={`mt-0.5 ${b ? "font-serif text-xl text-forest" : "text-muted/60"}`}>{b || "Not yet chosen"}</dd></div>)}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-muted">Sessions run 50–60 minutes, in person in Nairobi or via Google Meet. Late cancellations (under 24 hours) are charged at 50%.</p>
            </div>
          </aside>
        </div>
      </section>
      <Contact />
    </>
  );
}
