"use client";
import { FormEvent, useState } from "react";
import { Arrow } from "./site";
import { services } from "@/lib/content";
export default function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fileName, setFileName] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get("attachment") as File;
    if (file?.size > 5 * 1024 * 1024) { setStatus("error"); setMessage("Please choose a file smaller than 5 MB."); return; }
    setStatus("sending");
    try {
      const response = await fetch("/api/quote", { method: "POST", body: data });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your request. Please try again.");
      setStatus("success"); form.reset(); setFileName("");
    } catch (error) { setStatus("error"); setMessage(error instanceof Error ? error.message : "Please try again."); }
  }
  if (status === "success") return <div className="form-success" role="status"><span className="eyebrow">REQUEST RECEIVED</span><h2>THANK YOU.<br />LET’S BUILD.</h2><p>Your project enquiry has been delivered. The team will contact you using the details you provided.</p><button className="button" onClick={() => setStatus("idle")}>Send another enquiry <Arrow /></button></div>;
  return <form onSubmit={submit} className="quote-form"><div className="form-heading"><h3>Tell us about your project.</h3><p>Fields marked * are required.</p></div><div className="form-grid"><label>Your name *<input name="name" autoComplete="name" required maxLength={120} placeholder="Full name" /></label><label>Phone number *<input name="phone" type="tel" autoComplete="tel" required maxLength={30} placeholder="Your phone number" /></label><label>Email address *<input name="email" type="email" autoComplete="email" required maxLength={180} placeholder="you@company.com" /></label><label>Project location *<input name="location" required maxLength={250} placeholder="City / project address" /></label><label className="full">Type of work *<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(s => <option key={s.title}>{s.title}</option>)}<option>Complete interior construction</option><option>Renovation, repair or restoration</option><option>Other / let’s discuss</option></select></label><label className="full">Project details *<textarea name="description" rows={5} required minLength={20} maxLength={5000} placeholder="Tell us about the space, scope of work and your ideal timeline (at least 20 characters)." /></label><label className="upload full"><span>{fileName || "+  Add a project photo or document"}</span><small>PDF, JPG, PNG or WebP · Max 5 MB</small><input type="file" name="attachment" accept=".pdf,.jpg,.jpeg,.png,.webp" onChange={e => setFileName(e.target.files?.[0]?.name || "")} /></label></div><div className="honey" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div><label className="consent"><input name="consent" type="checkbox" required /> <span>I agree to be contacted about my project and have read the <a href="/privacy">privacy policy</a>.</span></label>{status === "error" && <p className="form-error" role="alert">{message}</p>}<button disabled={status === "sending"} className="button submit" type="submit">{status === "sending" ? "Sending your request…" : "Send project enquiry"}<Arrow diagonal /></button><p className="form-note">Straight to our team. A real conversation about your project.</p></form>;
}
