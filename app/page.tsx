import Image from "next/image";
import Link from "next/link";
import { Arrow, CTA, ProjectArrow } from "@/components/site";
import { ServiceIcon } from "@/components/service-icon";
import { companyName, ownerName, services } from "@/lib/content";
import { workPhotos, workPhotoSrc } from "@/lib/work-photos";

const featured = ["interior-steel-studs", "exterior-sheathing-facade", "drywall-and-insulation"];

const projectTypes = [
  { title: "Commercial fit-outs", text: "Steel stud partitions, drywall and suspended ceilings for new layouts and tenant improvements.", icon: "M4 21V8h7V3h9v18M2 21h20M7 11h1m-1 4h1m6-8h3m-3 4h3m-3 4h3m-3 6v-3h3v3" },
  { title: "Residential work", text: "Interior framing, insulation and drywall for new homes and renovations.", icon: "m3 10 9-7 9 7M5 9v12h14V9m-9 12v-6h4v6" },
  { title: "Repairs & alterations", text: "Wall and ceiling repairs, changes to existing layouts, and backing or sheathing where the job calls for it.", icon: "M14 6a4 4 0 0 0-5 5l-5 5a2 2 0 0 0 3 3l5-5a4 4 0 0 0 5-5l-3 3-2-2 3-3Z" },
];

const quoteSteps = [
  { title: "Send the basics", text: "Tell us the project location, the work you need and your target start date. Attach drawings or site photos if you have them." },
  { title: "Confirm the scope", text: "We’ll review what you’ve shared and get in touch if we need dimensions, site details or clarification." },
  { title: "Review the quote", text: "Once the scope is clear, we can put a quote together and discuss timing with you." },
];

export default function Home() {
  return <>
    <section className="section home-hero">
      <div className="hero-copy">
        <p className="eyebrow">Commercial & residential</p>
        <h1>Framing, drywall &amp; ceilings.</h1>
        <p>{companyName} installs interior walls, ceilings and specialty systems for new builds and renovations.</p>
        <div className="hero-actions">
          <Link href="/contact" className="button">Request a quote <Arrow /></Link>
          <Link href="/projects" className="text-link">See our work <Arrow /></Link>
        </div>
      </div>
      <figure className="hero-photo">
        <div className="media-frame"><Image src={workPhotoSrc("wide-exterior-framing")} alt="Curved steel studs around a building entrance under construction" fill preload sizes="(max-width: 800px) 90vw, (max-width: 1300px) 50vw, 680px" /></div>
        <figcaption>Curved exterior steel framing <span>Jobsite photo</span></figcaption>
      </figure>
    </section>

    <section className="section home-services" aria-labelledby="services-heading">
      <div className="section-heading">
        <div><p className="eyebrow">What we do</p><h2 id="services-heading">Services</h2></div>
        <p>We work with builders, project teams and property owners on new construction, renovations and repairs.</p>
      </div>
      <ul className="service-directory">
        {services.map((service, i) => <li key={service.title}><Link href={`/services#service-${i}`}><span className="service-label"><ServiceIcon name={service.icon} />{service.title}</span><Arrow /></Link></li>)}
      </ul>
    </section>

    <section className="section home-context" aria-labelledby="project-types-heading">
      <div className="section-heading">
        <h2 id="project-types-heading">Types of projects we take on</h2>
      </div>
      <div className="context-grid project-types">
        {projectTypes.map(project => <article key={project.title}>
          <span className="project-type-icon">
            <svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24" fill="none">
              <path d={project.icon} stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div><h3>{project.title}</h3><p>{project.text}</p></div>
        </article>)}
      </div>
    </section>

    <section className="work-band" aria-labelledby="work-heading">
      <div className="section">
        <div className="section-heading">
          <div><p className="eyebrow">Past work</p><h2 id="work-heading">From our jobsites</h2></div>
          <Link className="text-link" href="/projects">All photos and videos <Arrow /></Link>
        </div>
        <div className="featured-grid">
          {featured.map(id => workPhotos.find(photo => photo.id === id)).filter(photo => photo !== undefined).map(photo => <Link className="project-card" href={`/projects?category=${photo.category}#jobsite-gallery`} key={photo.id}>
            <div className="project-image"><Image src={workPhotoSrc(photo.id)} alt={photo.alt} fill sizes="(max-width: 560px) 90vw, (max-width: 800px) 45vw, 30vw" /><ProjectArrow /></div>
            <h3>{photo.title}</h3>
          </Link>)}
        </div>
      </div>
    </section>

    <section className="section split-story">
      <div className="media-frame"><Image src={workPhotoSrc("sahni-crew")} alt="Crew members in SAHNI safety vests walking into a jobsite" fill sizes="(max-width: 800px) 90vw, 45vw" /></div>
      <div>
        <p className="eyebrow">About us</p>
        <h2>Meet the crew</h2>
        <p>Led by {ownerName}, our owner-operator, we work from drawings and coordinate our framing, drywall and ceiling work with the other trades on site.</p>
        <Link className="text-link" href="/about">About our company <Arrow /></Link>
      </div>
    </section>
    <section className="section home-context" aria-labelledby="quote-process-heading">
      <div className="section-heading">
        <h2 id="quote-process-heading">How to get a quote</h2>
      </div>
      <ol className="context-grid quote-steps">
        {quoteSteps.map((step, index) => <li key={step.title}>
          <span aria-hidden="true" className="step-number">{index + 1}.</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>)}
      </ol>
    </section>
    <CTA />
  </>;
}
