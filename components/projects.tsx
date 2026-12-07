"use client";
import Image from "next/image";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { workCategories, workPhotos, workPhotoSrc, type WorkCategory } from "@/lib/work-photos";
import { ProjectArrow } from "./site";

type Filter = WorkCategory | "all";

export default function Projects() {
  const category = useSearchParams().get("category");
  const initial = workCategories.find(item => item.id === category)?.id ?? "all";
  return <Gallery key={initial} initial={initial} />;
}

function Gallery({ initial }: { initial: Filter }) {
  const [filter, setFilter] = useState<Filter>(initial);
  const photos = workPhotos.filter(photo => filter === "all" || photo.category === filter);
  return <>
    <div className="filters" role="group" aria-label="Filter jobsite photos">
      {([{ id: "all", label: "All photos" }, ...workCategories] as const).map(item => <button type="button" aria-pressed={filter === item.id} className={filter === item.id ? "selected" : ""} key={item.id} onClick={() => setFilter(item.id)}>{item.label}</button>)}
    </div>
    <div className="portfolio-grid">
      {photos.map(photo => <article key={photo.id}>
        <a className="project-card" href={workPhotoSrc(photo.id)} aria-label={`View larger photo: ${photo.title}`}>
          <div className="project-image">
            <Image src={workPhotoSrc(photo.id)} alt={photo.alt} fill sizes="(max-width: 560px) 90vw, (max-width: 800px) 45vw, (max-width: 1420px) 30vw, 420px" />
            <ProjectArrow />
          </div>
          <div className="portfolio-content">
            <span className="eyebrow">{workCategories.find(item => item.id === photo.category)?.label}</span>
            <h3>{photo.title}</h3>
          </div>
        </a>
      </article>)}
    </div>
  </>;
}
