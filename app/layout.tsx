import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Header, Footer } from "@/components/site";
import { companyName } from "@/lib/content";
import "./site.css";

const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
export const metadata: Metadata = {
  title: { default: `${companyName} | Framing, Drywall & Ceilings`, template: `%s | ${companyName}` },
  description: "Steel stud framing, drywall, acoustic ceilings and specialty wall systems for commercial and residential construction.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={body.variable}><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /></body></html>;
}
