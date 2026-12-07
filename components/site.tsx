"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function Arrow(_props: { /** @deprecated All action arrows now use a chevron. */ diagonal?: boolean }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
export function ProjectArrow() {
  return <span className="project-arrow" aria-hidden="true"><Arrow /></span>;
}
export function ActionArrow() {
  return <span className="action-arrow" aria-hidden="true"><Arrow /></span>;
}
export function Logo() {
  return <Link href="/" className="logo" aria-label="Sahni Contracting home"><svg viewBox="0 0 44 44" aria-hidden="true"><path d="M41 4H12L3 13v8l6 6h22v3l-3 3H3v7h29l9-9v-7l-6-6H13v-4l3-3h25z" fill="currentColor" /></svg><span>SAHNI<small>CONTRACTING LTD.</small></span></Link>;
}
const nav = [["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Updates", "/updates"], ["Contact", "/contact"]];
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <><div className="topbar"><span>WALLS. CEILINGS. INTERIORS.</span><span>Built with care. Finished with pride.<i /></span></div><header className="header"><Logo /><nav id="main-navigation" className={open ? "nav open" : "nav"} aria-label="Main navigation">{nav.map(([name, href]) => <Link onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined} className={pathname === href ? "active" : ""} key={href} href={href}>{name}</Link>)}</nav><Link className="button header-cta" href="/contact">Request a quote <Arrow diagonal /></Link><button type="button" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(!open)}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d={open ? "m6 6 12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg></button></header></>;
}
export function CTA() {
  return <section className="cta"><div><span className="eyebrow">GOOD WORK STARTS WITH A CONVERSATION</span><h2>LET’S BUILD<br />SOMETHING <span>RIGHT.</span></h2></div><div><p>A new build. A fresh start. A space that needs more.<br />Tell us what you have in mind.</p><Link className="button white" href="/contact">Let’s talk about your project <Arrow diagonal /></Link></div><span className="cta-decoration" aria-hidden="true">S</span></section>;
}
export function Footer() {
  return <footer className="footer"><div className="footer-top"><div><Logo /><p>Walls. Ceilings. Interiors.<br />Built with quality.</p></div><div><span className="eyebrow">EXPLORE</span><div className="footer-nav">{nav.slice(1).map(([name, href]) => <Link href={href} key={href}>{name}</Link>)}</div></div><div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><Link className="footer-contact" href="/contact">Let’s get to work. <Arrow diagonal /></Link><p>Commercial & residential construction</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Vijay Contracting Ltd.</span><span>BUILT ON DETAILS. DEFINED BY QUALITY.</span><Link href="/privacy">Privacy policy</Link></div></footer>;
}
