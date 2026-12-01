"use client";
import Image from "next/image";
import Hero from "../components/Hero";
import { ClinicianCard } from "../components/Directory";
import { HelpPaths } from "../components/Contact";
import { Approach } from "../components/Therapy";
import { Button, Icon, Reveal, SectionHead, useApp, type FormKind } from "../components/ui";
import { CLINS } from "@/data";
import { Link } from "@/router";
import { SITE_IMAGES } from "@/lib/media";

const AUDIENCES: { t: string; d: string; cta: string; form: FormKind; icon: string }[] = [
  { t: "Individuals & couples", d: "A steady, private space to understand yourself and your relationships.", cta: "Book a Consultation", form: "book", icon: "heart" },
  { t: "Organisations", d: "Wellness programmes and training that build healthier, more resilient workplaces.", cta: "Partner with us", form: "organisation", icon: "leaf" },
  { t: "Schools & parents", d: "Project ROOTED supports young people, with parents and educators alongside.", cta: "School enquiry", form: "school", icon: "user" },
  { t: "Event organisers", d: "Invite Lisa to speak on mental health, mindset, leadership and more.", cta: "Invite Lisa to Speak", form: "speaking", icon: "mail" },
];

const SERVICES: { n: string; t: string; d: string; tags: string[]; to: string }[] = [
  { n: "01", t: "Therapy & Counselling", d: "Individual and couples therapy for all age groups, in person or online.", tags: ["Individual", "Couples", "All ages"], to: "/specialties#therapy" },
  { n: "02", t: "Coaching", d: "Forward-looking support for mindset, purpose, leadership and limiting beliefs.", tags: ["Mindset", "Purpose", "Leadership"], to: "/specialties#coaching" },
  { n: "03", t: "Corporate Wellness", d: "Investing in minds. Transforming workplaces.", tags: ["Organisations", "Programmes"], to: "/specialties#corporate" },
  { n: "04", t: "Schools, Youth & Mentorship", d: "Project ROOTED, a structured programme for ages 12 to 16.", tags: ["Junior ROOTED", "Senior ROOTED"], to: "/specialties#rooted" },
  { n: "05", t: "Training, Workshops & Programmes", d: "Professional and organisational training, mental health education and facilitator-led workshops.", tags: ["Education", "Workshops"], to: "/specialties#corporate" },
  { n: "06", t: "Speaking & Conferences", d: "Lisa speaks on mental health, mindset, relationships, leadership and more.", tags: ["Keynotes", "Panels"], to: "/resources#speaking" },
];

export default function Home() {
  const { openForm } = useApp();
  return (
    <>
      <Hero />

      <section id="audiences" className="mx-auto max-w-[1500px] scroll-mt-20 px-5 py-20 sm:py-28 md:px-10 lg:py-40">
        <SectionHead eyebrow="Who we serve" title={<>Care for <em className="text-gold-text">every</em> stage and setting.</>}>Based in Nairobi and working with clients across Kenya and the diaspora, in person and online.</SectionHead>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-gold/30 bg-gold/30 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a, i) => (
            <Reveal key={a.t} delay={i * 90} className="bg-ivory">
              <button onClick={() => openForm(a.form)} className="group flex h-full min-h-[22rem] w-full flex-col justify-between p-7 text-left transition-colors duration-500 hover:bg-forest sm:p-9">
                <span className="grid size-14 place-items-center rounded-full bg-tint text-forest transition-colors duration-500 group-hover:bg-gold-light group-hover:text-deep"><Icon name={a.icon} className="size-6" /></span>
                <span>
                  <span className="block font-serif text-3xl text-forest transition-colors duration-500 group-hover:text-ivory">{a.t}</span>
                  <span className="mt-3 block text-sm leading-relaxed text-muted transition-colors duration-500 group-hover:text-ivory/75">{a.d}</span>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-forest underline decoration-gold underline-offset-[6px] transition-colors duration-500 group-hover:text-gold-light">{a.cta}<Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="services" className="scroll-mt-20 bg-beige py-20 sm:py-28 lg:py-40">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8"><SectionHead eyebrow="Our services" title={<>Six ways we help <em className="text-gold-text">minds</em> flourish.</>}>Every pathway begins with listening. Fees are shared on enquiry.</SectionHead></div>
            <Reveal className="lg:col-span-4 lg:text-right"><p className="font-serif text-xl italic text-muted">Sessions run 50–60 minutes.<br />In person or via Google Meet.</p></Reveal>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((c, i) => (
              <Reveal key={c.n} delay={(i % 3) * 110}>
                <Link to={c.to} className="group relative flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-[2rem] border border-gold/30 bg-ivory p-6 transition-all duration-700 hover:-translate-y-1.5 hover:border-forest hover:bg-forest hover:shadow-[0_40px_80px_-30px_rgba(31,51,40,.5)] sm:p-8">
                  <Image src={SITE_IMAGES.leaves} alt="" fill sizes="33vw" className="object-cover opacity-0 mix-blend-soft-light transition-opacity duration-700 group-hover:opacity-50" />
                  <div className="relative flex items-start justify-between">
                    <span className="font-serif text-5xl font-light text-gold transition-colors duration-500 group-hover:text-gold-light">{c.n}</span>
                    <span className="grid size-11 place-items-center rounded-full border border-forest/20 text-forest transition-all duration-500 group-hover:border-gold-light group-hover:bg-gold-light group-hover:text-deep"><Icon name="arrow" className="size-5 -rotate-45 transition-transform duration-500 group-hover:rotate-0" /></span>
                  </div>
                  <div className="relative">
                    <h3 className="font-serif text-[2rem] leading-tight text-forest transition-colors duration-500 group-hover:text-ivory">{c.t}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">{c.tags.map((t) => <span key={t} className="rounded-full border border-sage/40 bg-tint px-3 py-1 text-xs text-forest transition-colors duration-500 group-hover:border-ivory/30 group-hover:bg-ivory/10 group-hover:text-ivory">{t}</span>)}</div>
                    <div className="my-5 hairline" />
                    <p className="text-sm leading-relaxed text-muted transition-colors duration-500 group-hover:text-ivory/80">{c.d}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-5 py-20 sm:py-28 md:px-10 lg:py-40">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-4">
            <div className="relative mx-auto max-w-sm">
              <div className="arch relative aspect-[4/5]"><Image src={SITE_IMAGES.lisa} alt="Lisa Tiampati, Founder & Lead Psychologist of LT Minds" fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover object-[50%_25%]" /></div>
              <div className="arch pointer-events-none absolute -inset-3 border border-gold/50" aria-hidden />
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-8">
            <p className="eyebrow">Meet the founder</p>
            <h2 className="mt-5 font-serif text-[2.5rem] leading-[1.04] text-forest sm:text-6xl lg:text-7xl">Lisa Tiampati</h2>
            <p className="mt-3 font-serif text-2xl italic text-gold-text">Founder &amp; Lead Psychologist</p>
            <blockquote className="mt-6 max-w-2xl font-serif text-2xl leading-snug text-forest sm:text-3xl">“LT Minds was born out of a deep conviction that meaningful transformation begins in the mind.”</blockquote>
            <p className="mt-5 max-w-xl text-muted">Psychologist, psychotherapist and mental wellness advocate, registered with the Counsellors and Psychologists Board (Kenya).</p>
            <div className="mt-8"><Link to="/about" className="group inline-flex items-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-[0.9rem] font-medium text-ivory transition hover:bg-deep">Read Lisa&apos;s story<Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></Link></div>
          </Reveal>
        </div>
      </section>

      <section className="bg-beige py-20 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10"><Approach /></div>
      </section>

      <section className="mx-auto max-w-[1500px] px-5 py-20 sm:py-28 md:px-10 lg:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Our clinicians" title={<>Licensed, warm, <em className="text-gold-text">attentive</em>.</>} />
          <Reveal><Link to="/clinicians" className="group inline-flex items-center gap-2 rounded-full border border-forest/30 px-6 py-3.5 text-sm font-medium text-forest transition hover:bg-forest hover:text-ivory">Meet All Clinicians<Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></Link></Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{CLINS.map((c, i) => <ClinicianCard key={c.slug} c={c} i={i} />)}</div>
      </section>

      <section className="relative isolate overflow-hidden bg-forest py-20 text-ivory sm:py-28 lg:py-36">
        <Image src={SITE_IMAGES.leaves} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20 mix-blend-luminosity" />
        <div className="mx-auto grid max-w-[1500px] items-end gap-10 px-5 md:px-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow !text-gold-light">Project ROOTED</p>
            <h2 className="mt-5 font-serif text-[2.5rem] leading-[1.02] sm:text-6xl lg:text-7xl">Helping young people grow <em className="text-gold-light">rooted</em>.</h2>
            <p className="mt-6 max-w-xl text-ivory/80">Junior ROOTED (12–13 years) and Senior ROOTED (14–16 years), with Essential, Growth and Complete options for schools.</p>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5 lg:text-right"><Link to="/specialties#rooted" className="group inline-flex items-center gap-2 rounded-full bg-gold-light px-7 py-4 text-sm font-medium text-deep transition hover:bg-ivory">Explore Project ROOTED<Icon name="arrow" className="size-4 transition group-hover:translate-x-1" /></Link></Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-5 py-20 sm:py-28 md:px-10">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-gold/30 p-7 sm:p-12 lg:flex-row lg:items-center">
            <div><p className="eyebrow">Speaking &amp; conferences</p><h2 className="mt-4 font-serif text-4xl text-forest sm:text-6xl">Invite Lisa to speak.</h2><p className="mt-3 max-w-xl text-muted">Mental health, mindset and identity, relationships, leadership and workplace, youth, women&apos;s empowerment, and faith and purpose.</p></div>
            <Button onClick={() => openForm("speaking")}>Invite Lisa to Speak</Button>
          </div>
        </Reveal>
      </section>

      <HelpPaths />
    </>
  );
}
