import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Header, Footer } from "@/components/site";
import "./site.css";

const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
export const metadata: Metadata = {
  title: { default: "SAHNI Contracting | Framing, Drywall & Ceilings", template: "%s | SAHNI Contracting" },
  description: "Steel stud framing, drywall, acoustic ceilings and specialty wall systems for commercial and residential construction.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={body.variable}><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /></body></html>;
}
