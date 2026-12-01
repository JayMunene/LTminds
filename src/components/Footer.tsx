"use client";
import Image from "next/image";
import { Link, navigate } from "@/router";
import { SITE_IMAGES } from "@/lib/media";
import { Button, Icon, Logo, Reveal, useApp } from "./ui";


export default function Footer({ hideCta = false }: { hideCta?: boolean }) {
  const { openCrisis } = useApp();
  const col = "text-left text-sm text-ivory/70 transition hover:text-gold-light";
  return (
    <>
      {!hideCta && <section className="relative isolate overflow-hidden bg-forest py-24 text-center text-ivory sm:py-32 lg:py-44">
        <Image src={SITE_IMAGES.leaves} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="-z-10 object-cover opacity-25 mix-blend-luminosity" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest via-transparent to-forest" />
        <Reveal className="mx-auto max-w-5xl px-5">
          <p className="eyebrow !text-gold-light">Renewing Your Mind, Transforming Your Life</p>
          <h2 className="mt-6 font-serif text-[2.6rem] font-light leading-[0.98] sm:text-6xl md:text-8xl lg:text-[8rem]">Begin your <em className="text-gold-light">journey</em> today.</h2>
          <div className="mt-10 flex flex-col items-stretch gap-3 min-[560px]:flex-row min-[560px]:flex-wrap min-[560px]:justify-center [&>button]:w-full min-[560px]:[&>button]:w-auto">
            <Button variant="gold" onClick={() => navigate("/book")}>Book a Consultation</Button>
            <a href="https://wa.me/254739441550" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ivory/30 px-6 py-3.5 text-[0.9rem] font-medium transition hover:bg-ivory hover:text-deep"><Icon name="wa" />WhatsApp</a>
            <a href="mailto:lisa@ltminds.com" className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ivory/30 px-6 py-3.5 text-[0.9rem] font-medium transition hover:bg-ivory hover:text-deep"><Icon name="mail" />lisa@ltminds.com</a>
          </div>
        </Reveal>
      </section>}

      <footer className="bg-forest text-ivory">
        <div className="mx-auto grid max-w-[1500px] gap-12 border-t border-gold-light/30 px-5 pb-12 pt-16 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light stacked />
            <p className="mt-6 text-center font-serif text-2xl italic text-ivory/80 lg:text-left">Renewing Your Mind, Transforming Your Life.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
              {[["Instagram", "instagram.com/lisathepsychologist"], ["TikTok", "tiktok.com/@lisathepsychologist"], ["Facebook", "facebook.com/people/Lisa-the-Psychologist/61571708071124/"], ["LinkedIn", "linkedin.com/in/lisa-tiampati-86280a23a"]].map(([s, u]) => <a key={s} href={`https://${u}`} target="_blank" rel="noreferrer" className="rounded-full border border-ivory/25 px-3.5 py-1.5 text-xs transition hover:border-gold-light hover:text-gold-light">{s}</a>)}
            </div>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-8">
            <div>
              <h4 className="eyebrow !text-gold-light">Explore</h4>
              <ul className="mt-5 space-y-3">{[["Home", "/"], ["About", "/about"], ["Specialties", "/specialties"], ["Clinicians", "/clinicians"], ["Resources", "/resources"], ["Speaking", "/resources#speaking"], ["Contact", "/book#contact"], ["Book a Consultation", "/book"]].map(([l, to]) => <li key={l}><Link to={to} className={col}>{l}</Link></li>)}</ul>
            </div>
            <div>
              <h4 className="eyebrow !text-gold-light">Visit</h4>
              <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed text-ivory/70">
                <p>LT Minds, 9 Park Square Mall, Ridgeways, off Kiambu Road, First Floor, Office F8, Nairobi, Kenya</p>
                <p>Tue–Fri, 9am–5pm, by appointment. Free parking.</p>
                <a href="https://maps.google.com/?q=Park+Square+Mall+Ridgeways+Nairobi" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-gold-light underline underline-offset-4"><Icon name="pin" />View on map</a>
              </address>
            </div>
            <div>
              <h4 className="eyebrow !text-gold-light">Contact</h4>
              <ul className="mt-5 space-y-3">
                <li><a href="mailto:lisa@ltminds.com" className={col}>lisa@ltminds.com</a></li>
                <li><a href="tel:+254739441550" className={col}>+254 739 441 550</a></li>
                <li><a href="https://wa.me/254739441550" className={col}>WhatsApp</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <div className="rounded-3xl border border-gold-light/40 bg-deep/50 p-6 text-xs leading-relaxed text-ivory/75">
            <button onClick={openCrisis} className="mb-2 flex items-center gap-2 text-left font-medium uppercase tracking-widest text-gold-light underline underline-offset-4"><span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-gold-light opacity-70" /><span className="relative size-2 rounded-full bg-gold-light" /></span>24/7 crisis support</button>
            LT Minds is not an emergency service, and therapy or coaching is not a replacement for emergency care. In a crisis call emergency services on 999 or 112, Befrienders Kenya on +254 722 178 177 (Mon–Fri 9am–5pm), or the National Child Helpline on 116 (24 hours).
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ivory/15 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 mt-10 text-xs text-ivory/75">
            <p className="flex items-center gap-3">© Leading in Transforming Minds Limited.<a href="/admin" aria-label="Admin sign in" title="Admin" className="grid size-8 place-items-center rounded-full border border-ivory/15 text-ivory/75 transition hover:border-gold-light hover:text-gold-light"><Icon name="lock" className="size-3.5" /></a></p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">{[["Privacy Policy", "/privacy"], ["Terms of Use", "/terms"], ["Disclaimer & Crisis Support", "/disclaimer"], ["Confidentiality", "/confidentiality"]].map(([l, to]) => <li key={l}><Link to={to} className="transition hover:text-gold-light">{l}</Link></li>)}</ul>
          </div>
        </div>
      </footer>
    </>
  );
}
