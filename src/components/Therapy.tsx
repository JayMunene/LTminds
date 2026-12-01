"use client";
import { useEffect, useState } from "react";
import { Button, Icon, Reveal, SectionHead, useApp } from "./ui";

const AREAS = ["Anxiety and depression", "Stress", "Self-esteem", "Relationships", "Life transitions", "Anger", "ADHD-related support", "Children, teens and autism", "Emotional growth"];
const STEPS = [
  ["Reach out", "Send a short request. We never ask for health or clinical history on our forms."],
  ["Initial consultation", "A 50–60 minute first conversation to understand what you need and whether we are the right fit."],
  ["Agree the way forward", "Choose individual or couples work, in person or on Google Meet, at a rhythm that suits your life."],
  ["Begin sessions", "Regular, unhurried sessions, confirmed once the required payment is received."],
];
const POLICIES = ["At least 24 hours' notice to cancel or reschedule. Less than 24 hours' notice is charged at 50% of the session fee.", "Sessions begin and end on time. Late arrival may shorten the session.", "Appointments are confirmed once the required payment is received.", "If LT Minds cancels, you are offered another appointment or an appropriate refund."];
const COACHING = ["Personal transformation", "Mindset", "Purpose and direction", "Leadership", "Limiting beliefs"];
const FAQS: [string, string][] = [
  ["How long is a session?", "Individual, couples, initial consultation and coaching sessions run 50 to 60 minutes."],
  ["Do you offer online sessions?", "Yes. Online sessions are held on Google Meet, for clients across the diaspora including the USA, UK, Canada, Norway, South Africa and Tanzania."],
  ["Who do you work with?", "All ages: children, teens and adults, individually or as couples."],
  ["Where are you based, and when?", "LT Minds, 9 Park Square Mall, Ridgeways, off Kiambu Road, First Floor, Office F8, Nairobi. Tuesday to Friday, 9:00am to 5:00pm, by appointment. Parking is free."],
  ["What are your fees?", "Fees are shared on enquiry. Please get in touch and we will send them to you."],
  ["What if I need to cancel?", "Please give at least 24 hours' notice. Less than 24 hours' notice is charged at 50% of the session fee."],
  ["Is this an emergency service?", "No. If you are in crisis, call 999 or 112, Befrienders Kenya on +254 722 178 177 (Mon–Fri 9am–5pm), or the National Child Helpline on 116 (24 hours)."],
];

export const APPROACH = [["Evidence-based", "Grounded in recognised approaches such as CBT and mindfulness-based cognitive therapy."], ["Compassionate", "Warm, person-centred care that never makes you feel broken."], ["Transformational", "Understanding that leads to lasting, meaningful change in how you live."]];

export default function Therapy() {
  const { openForm } = useApp();
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => { if (!auto) return; const t = setInterval(() => setStep((s) => (s + 1) % 4), 4500); return () => clearInterval(t); }, [auto]);

  return (
    <section className="mx-auto max-w-[1500px] px-5 pb-20 md:px-10 sm:pb-28 lg:pb-40">
      <div id="therapy" className="grid scroll-mt-24 gap-12 pt-16 lg:grid-cols-12 lg:gap-20 sm:pt-24">
        <div className="lg:col-span-5">
          <SectionHead eyebrow="Therapy & counselling" title={<>Support that meets you <em className="text-gold-text">where you are</em>.</>}>Individual and couples therapy for all age groups, in person in Nairobi or online via Google Meet.</SectionHead>
          <Reveal delay={100}><div className="mt-8 hidden lg:block"><Button onClick={() => openForm("therapy")}>Request therapy</Button></div></Reveal>
        </div>
        <Reveal className="lg:col-span-7" delay={100}>
          <p className="eyebrow">Areas of support</p>
          <ul className="mt-5 flex flex-wrap gap-2.5">{AREAS.map((a) => <li key={a} className="rounded-full border border-sage/40 bg-tint px-4 py-2 text-sm text-forest transition hover:bg-forest hover:text-ivory">{a}</li>)}</ul>
          <div id="coaching" className="mt-10 scroll-mt-24 rounded-[2rem] bg-beige p-6 sm:p-8">
            <p className="eyebrow">Coaching &amp; therapy, the difference</p>
            <p className="mt-3 leading-relaxed text-muted">Therapy explores and treats emotional and psychological difficulties. Coaching is forward-looking, focused on goals, mindset, purpose and leadership. <strong className="font-medium text-forest">Coaching is not a substitute for mental health treatment.</strong></p>
            <p className="mt-5 text-xs uppercase tracking-widest text-gold-text">Coaching areas</p>
            <ul className="mt-3 flex flex-wrap gap-2">{COACHING.map((c) => <li key={c} className="rounded-full border border-sage/40 bg-ivory px-3.5 py-1.5 text-sm text-forest">{c}</li>)}</ul>
            <button onClick={() => openForm("coaching")} className="mt-5 text-sm text-forest underline decoration-gold underline-offset-[6px]">Make a coaching enquiry</button>
          </div>
          <div className="mt-8 lg:hidden"><Button onClick={() => openForm("therapy")}>Request therapy</Button></div>
        </Reveal>
      </div>

      <div className="mt-24 sm:mt-32">
        <Reveal><p className="eyebrow">What to expect</p><h3 className="mt-4 max-w-2xl font-serif text-4xl text-forest sm:text-5xl md:text-6xl">Four unhurried steps.</h3></Reveal>
        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gold/30 lg:block" />
          <div className="absolute left-0 top-6 hidden h-px bg-forest transition-all duration-700 lg:block" style={{ width: `${(step / 3) * 100}%` }} />
          <ol className="grid gap-8 lg:grid-cols-4">
            {STEPS.map(([t, d], n) => (
              <li key={t}><button onClick={() => { setStep(n); setAuto(false); }} className="group block w-full text-left">
                <span className={`relative grid size-12 place-items-center rounded-full border font-serif text-xl transition-all duration-500 ${n <= step ? "border-forest bg-forest text-ivory" : "border-gold/50 bg-ivory text-forest"} ${n === step ? "scale-110 shadow-lg" : ""}`}>{n + 1}</span>
                <h4 className={`mt-6 font-serif text-3xl transition-colors ${n === step ? "text-forest" : "text-forest/50 group-hover:text-forest"}`}>{t}</h4>
                <p className={`mt-3 text-sm leading-relaxed transition-all duration-500 ${n === step ? "max-h-40 text-muted opacity-100" : "max-h-0 overflow-hidden opacity-0 lg:max-h-40 lg:opacity-40"}`}>{d}</p>
              </button></li>
            ))}
          </ol>
        </div>
      </div>

      <Reveal className="mt-24 sm:mt-32">
        <div className="grid gap-8 rounded-[2rem] border border-gold/30 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><p className="eyebrow">Session policies</p><h3 className="mt-3 font-serif text-4xl text-forest">Clear, fair, in writing.</h3></div>
          <ul className="grid gap-x-10 gap-y-5 lg:col-span-8 sm:grid-cols-2">{POLICIES.map((p) => <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-gold" />{p}</li>)}</ul>
        </div>
      </Reveal>
      <Reveal className="mt-16 sm:mt-24">
        <p className="eyebrow">Frequently asked questions</p>
        <div className="mt-5 divide-y divide-gold/30 border-y border-gold/30">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-2xl text-forest marker:hidden sm:text-3xl">{q}<Icon name="chevron" className="size-5 shrink-0 text-gold transition-transform duration-300 group-open:rotate-180" /></summary>
              <p className="max-w-3xl pb-5 leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function Approach() {
  return (
    <div className="grid gap-px overflow-hidden rounded-[2rem] border border-gold/30 bg-gold/30 md:grid-cols-3">
      {APPROACH.map(([t, d], i) => <Reveal key={t} delay={i * 100} className="bg-ivory"><div className="h-full p-7 sm:p-10"><p className="eyebrow">Our approach · 0{i + 1}</p><h3 className="mt-4 font-serif text-4xl text-forest">{t}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{d}</p></div></Reveal>)}
    </div>
  );
}
