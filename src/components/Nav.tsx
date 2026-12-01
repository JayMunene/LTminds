"use client";
import { useEffect, useState } from "react";
import { Link, useLocation } from "@/router";
import { Icon, Logo } from "./ui";

export const PAGES: [string, string][] = [["Home", "/"], ["About", "/about"], ["Specialties", "/specialties"], ["Clinicians", "/clinicians"], ["Resources", "/resources"]];

export default function Nav() {
  const { path } = useLocation();
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => setMobile(false), [path]);
  const on = (to: string) => (to === "/" ? path === "/" : path.startsWith(to));

  return (
    <header className={`sticky top-0 z-50 border-b transition-all duration-500 ${scrolled ? "border-gold/30 bg-ivory/90 backdrop-blur-xl" : "border-transparent bg-ivory"}`}>
      <div className="mx-auto grid max-w-[1500px] grid-cols-[1fr_auto] items-center gap-6 px-4 py-3 sm:px-5 sm:py-4 md:px-10 lg:grid-cols-[1fr_auto_1fr]">
        <Link to="/" className="min-w-0 justify-self-start" aria-label="LT Minds home"><Logo /></Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {PAGES.map(([l, to]) => (
            <Link key={to} to={to} aria-current={on(to) ? "page" : undefined} className={`group relative px-4 py-2 text-[0.92rem] transition ${on(to) ? "text-forest" : "text-ink hover:text-forest"}`}>
              {l}
              <span className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ${on(to) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"}`} />
              {on(to) && <span className="absolute left-1/2 -bottom-2 size-1 -translate-x-1/2 rounded-full bg-gold" />}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 justify-self-end">
          <Link to="/book" className="rounded-full bg-forest px-4 py-3 text-[0.82rem] font-medium text-ivory transition hover:bg-deep sm:px-6 sm:text-[0.88rem]"><span className="sm:hidden">Book</span><span className="hidden sm:inline">Book a Consultation</span></Link>
          <button onClick={() => setMobile(!mobile)} aria-label="Menu" aria-expanded={mobile} className="grid size-11 place-items-center rounded-full border border-forest/20 text-forest lg:hidden"><Icon name={mobile ? "close" : "menu"} className="size-5" /></button>
        </div>
      </div>
      {mobile && (
        <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-gold/20 bg-ivory px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:hidden" style={{ animation: "fade .3s" }}>
          {PAGES.map(([l, to]) => <Link key={to} to={to} className={`flex items-center justify-between border-b border-gold/20 py-3.5 font-serif text-2xl ${on(to) ? "text-gold-text" : "text-forest"}`}>{l}{on(to) && <span className="size-1.5 rounded-full bg-gold" />}</Link>)}
        </div>
      )}
    </header>
  );
}
