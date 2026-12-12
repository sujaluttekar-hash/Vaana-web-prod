"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { property, contact } from "@/data/property";

const LINKS = [
  { href: "/#suites", label: "Suites" },
  { href: "/#experience", label: "Experience" },
  { href: "/#dining", label: "Dining" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#location", label: "Location" },
];

export function Nav() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const darkHero = path === "/" || path.startsWith("/suites/");
    const on = () => setSolid(!darkHero || window.scrollY > window.innerHeight * 0.85);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);
  useEffect(() => setOpen(false), [path]);

  const light = !solid && !open;
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${solid && !open ? "bg-ivory/90 text-forest backdrop-blur-md" : "text-ivory"} ${open ? "bg-forest-deep" : ""}`}
    >
      <div className="container-lux flex h-20 items-center justify-between">
        <Link href="/" className="font-serif text-2xl tracking-[0.32em]" aria-label={`${property.name} — home`}>
          VAANA
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`eyebrow link-line ${light ? "text-ivory/80" : ""}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/book" className={`btn !px-5 !py-3 ${solid && !open ? "btn-solid" : "btn-ghost"}`}>Reserve</Link>
          <button className="eyebrow md:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="container-lux flex h-[calc(100svh-5rem)] flex-col justify-center gap-6 pb-20">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="display text-5xl text-ivory">{l.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function PreviewBanner() {
  if (process.env.NEXT_PUBLIC_PREVIEW_BANNER === "off") return null;
  return (
    <div className="fixed right-0 top-20 z-[60] bg-ember px-3 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-forest-deep md:text-[10px]">
      Preview<span className="hidden md:inline"> · placeholder media · details pending verification</span>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="grain relative bg-forest-deep text-ivory">
      <div className="container-lux grid gap-14 py-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="display text-6xl md:text-7xl">Vaana</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/60">
            {property.location.value}. A StayVista retreat.
          </p>
          <Link href="/book" className="btn btn-ivory mt-10">Reserve your suite</Link>
        </div>
        <div className="grid grid-cols-2 gap-10 text-sm md:col-span-7 md:grid-cols-3">
          <div>
            <p className="eyebrow text-ivory/40">Stay</p>
            <ul className="mt-5 space-y-3 text-ivory/80">
              <li><Link className="link-line" href="/#suites">The suites</Link></li>
              <li><Link className="link-line" href="/#experience">The experience</Link></li>
              <li><Link className="link-line" href="/#dining">Dining</Link></li>
              <li><Link className="link-line" href="/#location">Getting here</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-ivory/40">Contact</p>
            <ul className="mt-5 space-y-3 text-ivory/80">
              {contact.phone && <li><a className="link-line" href={`tel:${contact.phone}`}>{contact.phone}</a></li>}
              {contact.whatsapp && <li><a className="link-line" href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}>WhatsApp</a></li>}
              {contact.email && <li><a className="link-line" href={`mailto:${contact.email}`}>{contact.email}</a></li>}
              <li><a className="link-line" href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a className="link-line" href={contact.stayvista} target="_blank" rel="noopener noreferrer">StayVista</a></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-ivory/40">Policies</p>
            <ul className="mt-5 space-y-3 text-ivory/80">
              <li><Link className="link-line" href="/policies#house-rules">House rules</Link></li>
              <li><Link className="link-line" href="/policies#cancellation">Cancellation</Link></li>
              <li><a className="link-line" href="https://www.stayvista.com/terms-and-conditions" target="_blank" rel="noopener noreferrer">Terms</a></li>
              <li><a className="link-line" href="https://www.stayvista.com/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container-lux flex flex-col justify-between gap-2 border-t border-ivory/10 py-6 text-[11px] uppercase tracking-[0.2em] text-ivory/40 md:flex-row">
        <p>© {new Date().getFullYear()} StayVista. Vaana by the Fort.</p>
        <p>Bookings are confirmed by StayVista only.</p>
      </div>
    </footer>
  );
}
