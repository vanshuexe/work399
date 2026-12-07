import type { Metadata } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import { Header, Footer } from "@/components/site";
import "./globals.css";

const display = Barlow_Condensed({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
export const metadata: Metadata = {
  title: { default: "Vijay Contracting Ltd. | Built right. From the inside out.", template: "%s | Vijay Contracting Ltd." },
  description: "Walls. Ceilings. Interiors. Commercial and residential steel stud framing, drywall, acoustic ceilings and specialty wall systems. Tell us about your project.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${display.variable} ${body.variable}`}><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /></body></html>;
}
