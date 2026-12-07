import type { services } from "@/lib/content";

type ServiceIconName = (typeof services)[number]["icon"];

const paths: Record<ServiceIconName, string> = {
  framing: "M3 5h18v14H3zM9 5v14m6-14v14",
  drywall: "M4 3h12v14H4zM8 21h12V7M7 7h6m-6 4h6",
  ceilings: "M4 8h16v12H4zM4 14h16M9 8v12m6-12v12M7 4v4m10-4v4",
  insulation: "M3 5h18v14H3zM3 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0",
  walls: "M3 4h18v16H3zM3 12h18M9 4v8m6 0v8",
  ipac: "M12 3c2 2 5 3 8 3v5c0 4-3 7.5-8 10-5-2.5-8-6-8-10V6c3 0 6-1 8-3Zm0 6v6m-3-3h6",
};

export function ServiceIcon({ name }: { name: ServiceIconName }) {
  return <svg className="service-icon" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d={paths[name]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}
