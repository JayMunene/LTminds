"use client";
import { useEffect, useState } from "react";
import { Button, Icon, Modal, type FormKind } from "./ui";

type F = { n: string; l: string; t?: "text" | "email" | "tel" | "date" | "textarea" | "select" | "chips" | "multi"; o?: string[]; half?: boolean; req?: boolean };
const T = (n: string, l: string, extra: Partial<F> = {}): F => ({ n, l, t: "text", half: true, req: true, ...extra });
const CONTACT = [T("name", "Full name", { half: false }), T("email", "Email", { t: "email" }), T("phone", "Phone", { t: "tel" })];
const DAYS = ["Tue", "Wed", "Thu", "Fri"];

const FORMS: Record<Exclude<FormKind, "book">, { title: string; intro: string; fields: F[] }> = {
  therapy: { title: "Therapy booking request", intro: "Individual and couples sessions run 50–60 minutes.", fields: [...CONTACT,
    { n: "type", l: "Session type", t: "chips", o: ["Individual", "Couples"] }, { n: "mode", l: "Format", t: "chips", o: ["In person", "Google Meet"] },
    { n: "for", l: "Therapy is for", t: "chips", o: ["Adult", "Teen", "Child"] }, { n: "days", l: "Preferred days", t: "multi", o: DAYS },
    T("times", "Preferred times", { req: false }), T("loc", "Your location (city or country)"), T("heard", "How did you hear about LT Minds?", { req: false, half: false }), { n: "note", l: "Short note", t: "textarea" }] },
  coaching: { title: "Coaching enquiry", intro: "Coaching is not a substitute for mental health treatment.", fields: [...CONTACT,
    { n: "area", l: "Coaching area", t: "select", o: ["Personal transformation", "Mindset", "Purpose and direction", "Leadership", "Limiting beliefs"], half: false }, { n: "mode", l: "Format", t: "chips", o: ["In person", "Online"] },
    { n: "days", l: "Preferred days", t: "multi", o: DAYS }, T("times", "Preferred times", { req: false, half: false }), { n: "note", l: "Short note", t: "textarea" }] },
  organisation: { title: "Organisation enquiry", intro: "For corporate wellness, training and workshops.", fields: [T("name", "Full name"), T("job", "Job title"), T("org", "Organisation", { half: false }), T("email", "Email", { t: "email" }), T("phone", "Phone", { t: "tel" }),
    { n: "service", l: "Service of interest", t: "select", o: ["Corporate wellness", "Training", "Workshops", "Mental health education", "Not sure yet"], half: false }, T("size", "Team size"), { n: "mode", l: "Format", t: "chips", o: ["In person", "Online", "Hybrid"] },
    T("dates", "Preferred dates", { half: false, req: false }), { n: "goals", l: "Your goals", t: "textarea" }] },
  school: { title: "School & youth enquiry", intro: "For Project ROOTED and school partnerships.", fields: [T("name", "Full name"), T("role", "Your role"), T("school", "School", { half: false }), T("email", "Email", { t: "email" }), T("phone", "Phone", { t: "tel" }),
    { n: "prog", l: "Programme", t: "select", o: ["Junior ROOTED (12–13)", "Senior ROOTED (14–16)", "Not sure yet"] }, { n: "opt", l: "ROOTED option", t: "select", o: ["Essential (4 sessions)", "Growth (8 sessions)", "Complete (15 sessions)"] },
    T("age", "Age group"), T("students", "Number of students"), { n: "note", l: "Message", t: "textarea" }] },
  speaking: { title: "Invite Lisa to Speak", intro: "Tell us about your event.", fields: [T("name", "Organiser name"), T("org", "Organisation"), T("email", "Email", { t: "email" }), T("phone", "Phone", { t: "tel" }),
    T("event", "Event name"), T("etype", "Event type"), T("date", "Event date", { t: "date" }), { n: "mode", l: "Format", t: "chips", o: ["In person", "Virtual", "Hybrid"] }, T("loc", "Location"), T("aud", "Audience"), T("att", "Expected attendance"),
    { n: "topic", l: "Topic area", t: "select", o: ["Mental health", "Mindset and identity", "Relationships", "Leadership and the workplace", "Youth", "Women's empowerment", "Faith and purpose (for Christian audiences)"], half: false },
    T("ptopic", "Proposed topic", { half: false, req: false }), { n: "note", l: "Additional information", t: "textarea", req: false }] },
  general: { title: "General enquiry", intro: "We usually reply by email.", fields: [...CONTACT, T("subject", "Subject", { half: false }), { n: "note", l: "Message", t: "textarea" }] },
};

const field = "w-full rounded-2xl border border-gold/40 bg-ivory px-4 py-3.5 text-base text-ink outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/10";
const Chip = ({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) => (
  <button type="button" onClick={onClick} aria-pressed={on} className={`rounded-full border px-4 py-2.5 text-sm transition ${on ? "border-forest bg-forest text-ivory" : "border-gold/40 text-forest hover:border-forest"}`}>{children}</button>
);

export function FormModal({ open, kind, onClose }: { open: boolean; kind: FormKind; onClose: () => void }) {
  const [k, setK] = useState<FormKind>("book");
  const [sent, setSent] = useState(false);
  const [vals, setVals] = useState<Record<string, string[]>>({});
  useEffect(() => { if (open) { setK(kind); setSent(false); setVals({}); } }, [open, kind]);
  const pick = (n: string, v: string, multi?: boolean) => setVals((x) => { const c = x[n] ?? []; return { ...x, [n]: multi ? (c.includes(v) ? c.filter((y) => y !== v) : [...c, v]) : [v] }; });
  const form = k === "book" ? null : FORMS[k];

  return (
    <Modal open={open} onClose={onClose} label="Enquiry form">
      <div className="p-6 pt-16 sm:p-8 sm:pt-14 md:p-12 md:pt-14">
        {sent ? (
          <div className="py-10 text-center" style={{ animation: "pop .6s" }}>
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-forest text-gold-light"><Icon name="check" className="size-8" /></span>
            <h3 className="mt-6 font-serif text-4xl text-forest sm:text-5xl">Thank you.</h3>
            <p className="mx-auto mt-3 max-w-sm text-muted">Your message has reached LT Minds. We will be in touch soon. Appointments are confirmed once the required payment is received.</p>
            <div className="mt-8"><Button onClick={onClose} icon={false}>Close</Button></div>
          </div>
        ) : !form ? (
          <>
            <p className="eyebrow">Book a consultation</p>
            <h3 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">Therapy or coaching?</h3>
            <p className="mt-2 text-muted">Not sure? Choose therapy, and we will guide you.</p>
            <div className="mt-8 grid gap-4 min-[520px]:grid-cols-2">
              {([["therapy", "Therapy", "Individual or couples psychological care"], ["coaching", "Coaching", "Forward-looking growth, mindset and leadership"]] as const).map(([x, t, d]) => (
                <button key={x} onClick={() => setK(x)} className="group rounded-3xl border border-gold/40 p-7 text-left transition hover:bg-forest hover:text-ivory"><span className="font-serif text-4xl">{t}</span><span className="mt-2 block text-sm opacity-70">{d}</span><Icon name="arrow" className="mt-6 size-5 text-gold transition group-hover:translate-x-2" /></button>
              ))}
            </div>
          </>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <p className="eyebrow">LT Minds</p>
            <h3 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">{form.title}</h3>
            <p className="mt-2 text-sm text-muted">{form.intro} Please do not share health or clinical history.</p>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {form.fields.map((f) => {
                const span = f.half === false || f.t === "textarea" || f.t === "chips" || f.t === "multi" ? "sm:col-span-2" : "";
                return (
                  <div key={f.n} className={span}>
                    {f.t === "chips" || f.t === "multi" ? (
                      <><span className="mb-2 block text-sm text-forest">{f.l}</span><div className="flex flex-wrap gap-2">{f.o!.map((o) => <Chip key={o} on={(vals[f.n] ?? []).includes(o)} onClick={() => pick(f.n, o, f.t === "multi")}>{o}</Chip>)}</div></>
                    ) : (
                      <label className="block text-sm text-forest"><span className="mb-1.5 block">{f.l}{f.req === false && <span className="text-muted"> (optional)</span>}</span>
                        {f.t === "textarea" ? <textarea rows={3} required={f.req !== false} className={field} />
                          : f.t === "select" ? <select required={f.req !== false} defaultValue="" className={field}><option value="" disabled>Select</option>{f.o!.map((o) => <option key={o}>{o}</option>)}</select>
                          : <input type={f.t} required={f.req !== false} className={field} />}
                      </label>
                    )}
                  </div>
                );
              })}
            </div>
            <label className="mt-6 flex items-start gap-3 text-sm text-muted"><input required type="checkbox" className="mt-1 size-4 shrink-0 accent-forest" /><span>I agree to the <a href="#" className="text-forest underline">Privacy Policy</a> and consent to LT Minds contacting me about this enquiry.</span></label>
            <p className="mt-4 rounded-2xl bg-beige p-4 text-xs leading-relaxed text-muted">In a crisis call 999 or 112. Befrienders Kenya +254 722 178 177 (Mon–Fri 9am–5pm). National Child Helpline 116 (24 hours).</p>
            <div className="mt-6"><Button type="submit">Send enquiry</Button></div>
          </form>
        )}
      </div>
    </Modal>
  );
}

export function CrisisModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} label="Crisis resources">
      <div className="p-6 pt-16 sm:p-8 sm:pt-14 md:p-12 md:pt-14">
        <p className="eyebrow">You are not alone</p>
        <h3 className="mt-3 font-serif text-4xl text-forest sm:text-5xl">Crisis resources</h3>
        <p className="mt-3 text-muted">LT Minds is not an emergency service. If you or someone near you is in immediate danger, please reach out now.</p>
        <ul className="mt-8 divide-y divide-gold/30 border-y border-gold/30">
          {[["Emergency services", "999 or 112", "tel:999", "24 hours"], ["Befrienders Kenya", "+254 722 178 177", "tel:+254722178177", "Mon–Fri, 9am–5pm"], ["National Child Helpline", "116", "tel:116", "24 hours"]].map(([n, p, h, t]) => (
            <li key={n}><a href={h} className="flex flex-wrap items-center justify-between gap-2 py-5"><span><span className="block font-serif text-3xl text-forest">{n}</span><span className="text-sm text-muted">{t}</span></span><span className="flex items-center gap-3 text-lg text-forest"><Icon name="phone" className="size-5 text-gold" />{p}</span></a></li>
          ))}
        </ul>
      </div>
    </Modal>
  );
}
