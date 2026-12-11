"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { companyName, ownerName } from "@/lib/content";

export function Arrow(_props: { /** @deprecated All action arrows now use a chevron. */ diagonal?: boolean }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
export function ProjectArrow() {
  return <span className="project-arrow" aria-hidden="true"><Arrow /></span>;
}
export function Logo() {
  return <Link href="/" className="logo" aria-label={`${ownerName} — ${companyName} home`}><svg viewBox="0 0 44 44" aria-hidden="true"><path d="M41 4H12L3 13v8l6 6h22v3l-3 3H3v7h29l9-9v-7l-6-6H13v-4l3-3h25z" fill="currentColor" /></svg><span>{ownerName}<small>{companyName}</small></span></Link>;
}
const nav = [["Home", "/"], ["Services", "/services"], ["Projects", "/projects"], ["About", "/about"], ["Contact", "/contact"]];
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="header" onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
    <div className="header-inner">
      <Logo />
      <nav id="main-navigation" className={open ? "nav open" : "nav"} aria-label="Main navigation">
        {nav.map(([name, href]) => <Link onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined} key={href} href={href}>{name}</Link>)}
      </nav>
      <Link className="button header-cta" href="/contact">Request a quote <Arrow /></Link>
      <button type="button" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d={open ? "m6 6 12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
      </button>
    </div>
  </header>;
}
export function CTA() {
  return <section className="cta">
    <div className="section cta-inner">
      <div><h2>Have a project to price?</h2><p>Send us the scope, location and any drawings you have.</p></div>
      <Link className="button" href="/contact">Request a quote <Arrow /></Link>
    </div>
  </section>;
}
export function Footer() {
  return <footer className="footer">
    <div className="section footer-inner">
      <div className="footer-top"><Logo /><nav className="footer-nav" aria-label="Footer navigation">
        {nav.slice(1).map(([name, href]) => <Link href={href} key={href}>{name}</Link>)}
        <Link href="/updates">Site updates</Link>
      </nav></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {companyName}</span><Link href="/privacy">Privacy policy</Link></div>
    </div>
  </footer>;
}
