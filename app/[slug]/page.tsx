import { notFound } from "next/navigation";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { Arrow, CTA } from "@/components/site";
import QuoteForm from "@/components/quote-form";
import Projects from "@/components/projects";
import JobsiteVideos from "@/components/jobsite-videos";
import { ServiceIcon } from "@/components/service-icon";
import { companyName, ownerName, services } from "@/lib/content";
import { workPhotoSrc } from "@/lib/work-photos";

const pages: Record<string, { title: string; intro: string }> = {
  about: { title: `About ${companyName}`, intro: `${ownerName} owns and operates ${companyName}, an interior construction company working on commercial and residential builds and renovations.` },
  services: { title: "Construction services", intro: "Framing, drywall, insulation, ceilings and specialty wall systems. Talk to us about one part of the job or the full interior scope." },
  projects: { title: "Past work", intro: "Photos and short videos of our work during construction." },
  updates: { title: "Site updates", intro: "Short clips from our jobsites." },
  contact: { title: "Request a quote", intro: "Tell us what you’re building, where it is and when you need the work done." },
  privacy: { title: "Privacy policy", intro: "How we handle the information you share when you enquire about a project." },
};
export function generateStaticParams() { return Object.keys(pages).map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; return { title: slug.charAt(0).toUpperCase() + slug.slice(1) }; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug]; if (!page) notFound();
  return <><section className="section page-hero">
    <h1>{page.title}</h1><p>{page.intro}</p>
    {slug === "projects" && <a className="text-link" href="#jobsite-videos-heading">Watch the jobsite videos <Arrow /></a>}
  </section>
    {slug === "services" && <section className="section service-list" aria-label="Service details">
      {services.map((service, i) => <article id={`service-${i}`} key={service.title}>
        <h2 className="service-label"><ServiceIcon name={service.icon} />{service.title}</h2><p>{service.text}</p>
      </article>)}
    </section>}
    {slug === "about" && <section className="section split-story about-story">
      <div className="media-frame"><Image src={workPhotoSrc("sahni-crew")} alt="Crew members in SAHNI safety vests walking onto a jobsite" fill sizes="(max-width: 800px) 90vw, 45vw" /></div>
      <div><h2>Working with your project team</h2>
        <p>We install steel stud framing, drywall, insulation, ceiling systems and specialty wall assemblies. We also take on repairs and restoration work.</p>
        <p>Share your plans and schedule so we can review the scope and coordinate with the other trades on site.</p>
        <Link className="text-link" href="/services">See our services <Arrow /></Link>
      </div>
    </section>}
    {slug === "projects" && <>
      <section id="jobsite-gallery" className="section projects-section" aria-label="Past work photo gallery"><Suspense fallback={<p>Loading jobsite photos…</p>}><Projects /></Suspense></section>
      <JobsiteVideos />
    </>}
    {slug === "updates" && <JobsiteVideos />}
    {slug === "contact" && <section className="contact-layout section">
      <QuoteForm />
      <aside>
        <h2>What to include</h2>
        <ul><li>Project address or city</li><li>Work you need priced</li><li>Expected start date or deadline</li><li>Drawings or jobsite photos, if available</li></ul>
        {process.env.NEXT_PUBLIC_COMPANY_PHONE && <a className="contact-direct" href={`tel:${process.env.NEXT_PUBLIC_COMPANY_PHONE}`}>{process.env.NEXT_PUBLIC_COMPANY_PHONE}</a>}
        {process.env.NEXT_PUBLIC_COMPANY_EMAIL && <a className="contact-direct" href={`mailto:${process.env.NEXT_PUBLIC_COMPANY_EMAIL}`}>{process.env.NEXT_PUBLIC_COMPANY_EMAIL}</a>}
      </aside>
    </section>}
    {slug === "privacy" && <section className="section privacy-copy"><h2>Project enquiry information</h2><p>We collect the name, email address, phone number, project location, description and optional attachments you provide. We use this information to assess your enquiry, communicate with you and prepare project discussions or quotes.</p><h2>Delivery and access</h2><p>Enquiries are delivered to the company by email, and a contact summary may be sent by SMS. Our configured email and SMS service providers process this information to deliver those messages. Please do not upload sensitive personal, medical or financial information.</p><h2>Your choices</h2><p>You can request access, correction or deletion of your enquiry information by contacting us through the contact page. We retain enquiry information only as needed for project communication, business records and applicable legal requirements.</p><Link className="text-link" href="/contact">Contact us <Arrow /></Link></section>}
    {slug !== "contact" && slug !== "privacy" && <CTA />}</>;
}
