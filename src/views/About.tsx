"use client";
import Founder from "../components/Founder";
import { Icon, PageHeader, Reveal, SectionHead } from "../components/ui";
import { PORTALS } from "@/data";

const CARDS = [
  { t: "Clinical Licensing & Board Registry Verification", d: "Confirm registration with the Counsellors and Psychologists Board (Kenya), Reg. No. C&P/P/0864/2024.", icon: "shield", url: PORTALS.registry },
  { t: "Partner Wellness & Telehealth Portal", d: "Secure access to our partner wellness platform and online session portal.", icon: "video", url: PORTALS.telehealth },
  { t: "Published Research & Press Archive", d: "Articles, talks and press coverage relating to LT Minds and its work.", icon: "leaf", url: PORTALS.press },
];
const Ext = ({ className = "" }: { className?: string }) => <span aria-hidden className={className}>↗</span>;

function Wrapper({ url, className, children }: { url: string; className: string; children: React.ReactNode }) {
  return url
    ? <a href={url} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
    : <div className={className.replace(/hover:[^\s]+/g, "")}>{children}</div>;
}

export default function About() {
  return (
    <>
      <PageHeader crumb="About" eyebrow="Clinical philosophy" title={<>Transformation begins <em className="text-gold-text">within</em>.</>}>
        LT Minds (Leading in Transforming Minds Limited) offers accessible, evidence-based psychological care, mental health education and wellness initiatives, rooted in compassion and clinical rigour, and open to people of every background.
      </PageHeader>
      <section className="mx-auto grid max-w-[1500px] gap-px px-5 py-16 md:px-10 sm:py-24">
        <div className="grid gap-px overflow-hidden rounded-[2rem] border border-gold/30 bg-gold/30 md:grid-cols-3">
          {[["Philosophy", "We believe meaningful change begins in the mind, and that care should be warm, clear and dignified, never making anyone feel broken."], ["Practice", "Founded by Lisa Tiampati, LT Minds serves individuals, couples, organisations, schools and event organisers in Kenya and the diaspora."], ["Accreditation", "Registered with the Counsellors and Psychologists Board (Kenya). Approaches include CBT, MBCT, person-centred and art therapy."]].map(([t, d], i) => (
            <Reveal key={t} delay={i * 100} className="bg-ivory"><div className="h-full p-7 sm:p-10"><p className="eyebrow">0{i + 1} · {t}</p><p className="mt-5 font-serif text-2xl leading-snug text-forest">{d}</p></div></Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-5 pb-4 md:px-10">
        <Reveal>
          <p className="eyebrow">Our story</p>
          <blockquote className="mt-5 max-w-4xl font-serif text-3xl leading-snug text-forest sm:text-5xl">“LT Minds was born out of a deep conviction that meaningful transformation begins in the mind.”</blockquote>
          <p className="mt-5 text-sm text-muted">Lisa Tiampati, Founder &amp; Lead Psychologist</p>
        </Reveal>
      </section>

      <Founder />

      <section className="bg-beige py-20 sm:py-28 lg:py-36">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHead eyebrow="Credentials, affiliations & external portals" title={<>Verify us. <em className="text-gold-text">Independently.</em></>}>Each link below leaves this site and opens in a new tab.</SectionHead>
            <Reveal>
              {PORTALS.registry ? (
                <>
                  <a href={PORTALS.registry} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-[0.92rem] font-medium text-ivory transition hover:bg-deep">
                    Visit Official Practice &amp; Registry Profile <Ext className="text-lg text-gold-light transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <p className="mt-2 text-center text-xs text-muted">Opens in new tab</p>
                </>
              ) : (
                <p className="rounded-full border border-gold/40 px-6 py-3.5 text-sm text-muted">Registry link coming soon</p>
              )}
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {CARDS.map((c, i) => (
              <Reveal key={c.t} delay={i * 100}>
                <Wrapper url={c.url} className="group flex h-full min-h-[20rem] flex-col justify-between rounded-[2rem] border border-gold/30 bg-ivory p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-forest hover:bg-forest hover:shadow-[0_40px_70px_-30px_rgba(31,51,40,.5)] sm:p-9">
                  <span className="flex items-start justify-between">
                    <span className="grid size-14 place-items-center rounded-full bg-tint text-forest transition-colors duration-500 group-hover:bg-gold-light group-hover:text-deep"><Icon name={c.icon} className="size-6" /></span>
                    {c.url && <Ext className="text-3xl text-gold transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-light" />}
                  </span>
                  <span>
                    <span className="block font-serif text-3xl leading-tight text-forest transition-colors duration-500 group-hover:text-ivory">{c.t}</span>
                    <span className="mt-3 block text-sm leading-relaxed text-muted transition-colors duration-500 group-hover:text-ivory/75">{c.d}</span>
                    <span className="mt-5 block text-xs uppercase tracking-widest text-gold-text transition-colors duration-500 group-hover:text-gold-light">{c.url ? <>Opens in new tab <span aria-hidden>↗</span></> : "Link coming soon"}</span>
                  </span>
                </Wrapper>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
