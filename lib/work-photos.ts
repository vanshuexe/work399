export const workCategories = [
  { id: "framing", label: "Steel framing" },
  { id: "drywall", label: "Drywall & insulation" },
  { id: "sheathing", label: "Exterior sheathing" },
  { id: "crew", label: "On site" },
] as const;

export type WorkCategory = (typeof workCategories)[number]["id"];

export const workPhotos = [
  { id: "interior-steel-studs", category: "framing", title: "Interior steel stud partitions", alt: "Open steel stud walls inside a room under construction" },
  { id: "wide-exterior-framing", category: "framing", title: "Curved exterior framing", alt: "Steel studs wrapping a rounded corner beside a framed opening" },
  { id: "drywall-and-insulation", category: "drywall", title: "Drywall and wall insulation", alt: "Taped drywall seams above exposed insulation along an interior wall" },
  { id: "exterior-sheathing-facade", category: "sheathing", title: "Exterior wall sheathing", alt: "Yellow sheathing panels along a facade with a large open doorway" },
  { id: "sahni-crew", category: "crew", title: "The SAHNI crew on site", alt: "Crew members wearing SAHNI safety vests walk toward a building under construction" },
  { id: "curved-soffit-framing", category: "framing", title: "Curved soffit framing", alt: "Parallel metal channels under a curved overhang above a glazed entrance" },
  { id: "insulated-door-opening", category: "drywall", title: "Insulation around an opening", alt: "Insulated stud bays and partially installed drywall around a tall opening" },
  { id: "full-height-steel-framing", category: "framing", title: "Full-height steel framing", alt: "Tall steel stud walls on both sides of an unfinished interior passage" },
  { id: "curved-wall-sheathing", category: "sheathing", title: "Sheathing a curved wall", alt: "Yellow sheathing panels following the curve of an exterior wall" },
  { id: "high-wall-drywall", category: "drywall", title: "High-wall drywall", alt: "Drywall panels lining a tall corridor with overhead services still exposed" },
  { id: "facade-framing-and-sheathing", category: "sheathing", title: "Facade framing and sheathing", alt: "Partially sheathed facade with exposed studs around door openings" },
  { id: "ceiling-and-wall-detail", category: "drywall", title: "Wall-to-ceiling detail", alt: "Drywall and insulated stud bays below exposed overhead pipes" },
  { id: "curved-steel-studs", category: "framing", title: "Steel studs at a rounded corner", alt: "Exposed exterior studs following a curve beneath a steel roof deck" },
  { id: "exterior-sheathing-courtyard", category: "sheathing", title: "Courtyard wall sheathing", alt: "Exterior sheathing lining a narrow open-air space between walls" },
  { id: "drywall-passage", category: "drywall", title: "Drywall around an interior passage", alt: "Unfinished drywall and exposed framing around a lit passage" },
] satisfies { id: string; category: WorkCategory; title: string; alt: string }[];

export function workPhotoSrc(id: string) {
  return `/work/${id}.webp`;
}
