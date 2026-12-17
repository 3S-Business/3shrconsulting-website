"use client";

import { useState, type FormEvent } from "react";
import { Icon, SocialIcon } from "./Icon";
import { services, site } from "@/lib/content";

/**
 * Enquiry form. There is no backend yet, so on submit it composes a pre-filled
 * email (or WhatsApp message) to 3S HR Consulting with the visitor's details.
 */
export function ContactForm({ mode = "enquiry" }: { mode?: "enquiry" | "candidate" }) {
  const [sent, setSent] = useState(false);

  const compose = (form: HTMLFormElement) => {
    const d = new FormData(form);
    const lines = [...d.entries()].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`);
    const subject = mode === "candidate" ? `CV Submission – ${d.get("Name")}` : `Website Enquiry – ${d.get("Service") || "General"}`;
    return { subject, body: lines.join("\n") };
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { subject, body } = compose(e.currentTarget);
    const extra = mode === "candidate" ? "\n\n(Please attach your CV to this email.)" : "";
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body + extra)}`;
    setSent(true);
  };

  const onWhatsApp = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form!;
    if (!form.reportValidity()) return;
    const { subject, body } = compose(form);
    window.open(`${site.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`, "_blank", "noopener");
    setSent(true);
  };

  const field =
    "w-full rounded-none border border-ink/10 bg-white px-4 py-3.5 text-ink placeholder:text-body/50 outline-none transition focus:border-violet focus:ring-4 focus:ring-violet/10";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="sm:col-span-1">
        <span className="sr-only">Your name</span>
        <input name="Name" required placeholder="Your name *" className={field} autoComplete="name" />
      </label>
      <label>
        <span className="sr-only">Email</span>
        <input name="Email" type="email" required placeholder="Email address *" className={field} autoComplete="email" />
      </label>
      <label>
        <span className="sr-only">Phone</span>
        <input name="Phone" type="tel" required placeholder="Phone number *" className={field} autoComplete="tel" />
      </label>
      {mode === "enquiry" ? (
        <>
          <label>
            <span className="sr-only">Company</span>
            <input name="Company" placeholder="Company name" className={field} autoComplete="organization" />
          </label>
          <label className="sm:col-span-2">
            <span className="sr-only">Service of interest</span>
            <select name="Service" defaultValue="" className={field}>
              <option value="">I&apos;m interested in…</option>
              {services.map((s) => (
                <option key={s.slug}>{s.title}</option>
              ))}
              <option>Something else</option>
            </select>
          </label>
        </>
      ) : (
        <>
          <label>
            <span className="sr-only">Desired role</span>
            <input name="Desired role" required placeholder="Desired role / industry *" className={field} />
          </label>
          <label>
            <span className="sr-only">Experience</span>
            <select name="Experience" defaultValue="" className={field}>
              <option value="">Years of experience</option>
              <option>0 – 3 years</option>
              <option>3 – 8 years</option>
              <option>8+ years</option>
            </select>
          </label>
          <label>
            <span className="sr-only">Nationality</span>
            <input name="Nationality" placeholder="Nationality" className={field} />
          </label>
        </>
      )}
      <label className="sm:col-span-2">
        <span className="sr-only">Message</span>
        <textarea
          name="Message"
          rows={4}
          placeholder={mode === "candidate" ? "Tell us briefly about yourself" : "How can we help?"}
          className={`${field} resize-none`}
        />
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
        <button type="submit" className="btn btn-primary flex-1">
          <Icon name="mail" className="size-4" /> {mode === "candidate" ? "Email my details" : "Send enquiry"}
        </button>
        <button type="button" onClick={onWhatsApp} className="btn flex-1 bg-[#25d366] text-white hover:-translate-y-0.5 hover:shadow-lg">
          <SocialIcon name="whatsapp" className="size-4" /> Send via WhatsApp
        </button>
      </div>
      {sent && (
        <p className="flex items-center gap-2 rounded-none bg-mist p-4 text-sm text-ink sm:col-span-2" role="status">
          <Icon name="check" className="size-5 text-magenta" strokeWidth={2.5} />
          Your message has been prepared. Please send it from your email or WhatsApp app and we&apos;ll respond shortly.
        </p>
      )}
    </form>
  );
}
