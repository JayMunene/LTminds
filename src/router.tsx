"use client";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

let current: ReturnType<typeof useRouter> | null = null;

/** Registers the Next router so non-hook code (event handlers) can call navigate(). */
export function RouterBridge() {
  const router = useRouter();
  useEffect(() => { current = router; }, [router]);
  return null;
}

export const NAV_START = "lt:nav-start";
const announce = (to: string) => { if (typeof window !== "undefined" && to.split(/[?#]/)[0] !== window.location.pathname) window.dispatchEvent(new Event(NAV_START)); };

export function navigate(to: string) {
  announce(to);
  if (current) current.push(to);
  else window.location.assign(to);
}

export function useLocation() {
  const path = usePathname() || "/";
  return { path: path.replace(/\/$/, "") || "/" };
}

export function Link({ to, children, className = "", onClick, ...rest }: { to: string; children: ReactNode; className?: string; onClick?: () => void } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return <NextLink href={to} className={className} onClick={() => { announce(to); onClick?.(); }} {...rest}>{children}</NextLink>;
}
