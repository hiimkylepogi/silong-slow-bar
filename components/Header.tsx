"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="fixed inset-x-0 top-0 z-40 bg-ink/95 text-white"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap grid h-18 grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Main" className="hidden gap-5 md:flex lg:gap-7">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="py-2 hover:text-matcha">{n.label}</Link>
          ))}
        </nav>
        <Link href="/#home" onClick={() => setOpen(false)} className="justify-self-start">
          <Image src="/images/silong-logo-light.png" alt={site.name} width={1600} height={738} sizes="110px" loading="eager" className="h-11 w-auto" />
        </Link>
        <a href={site.directions} target="_blank" rel="noopener noreferrer" className="hidden justify-self-end rounded-md bg-matcha px-4 py-2 font-medium text-ink hover:bg-white md:block">
          Get directions
        </a>
        <button type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="grid size-11 place-items-center md:hidden">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 7h18M3 12h18M3 17h18"} />
          </svg>
        </button>
      </div>
      <nav id="mobile-nav" hidden={!open} aria-label="Mobile" className="border-t border-white/15 md:hidden">
        <div className="wrap flex flex-col pb-5">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-white/10 py-3 text-xl">{n.label}</Link>
          ))}
          <a href={site.directions} target="_blank" rel="noopener noreferrer" className="mt-4 rounded-md bg-matcha px-4 py-3 text-center font-medium text-ink">Get directions</a>
        </div>
      </nav>
    </header>
  );
}
