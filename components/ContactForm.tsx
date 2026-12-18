"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon, SocialIcon } from "./Icon";
import { services, site } from "@/lib/content";

type Status = { status: "idle" | "success" | "error"; message: string };

/** Web3Forms access key: public by design (it can only deliver to the inbox it was created for). */
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

/** Form fields that are not part of the enquiry itself. */
const INTERNAL = new Set(["botcheck"]);

/**
 * Enquiry form. "Send enquiry" delivers the details to the 3S inbox through Web3Forms (https://web3forms.com);
 * "Send via WhatsApp" opens a pre-filled WhatsApp chat instead.
 */
export function ContactForm({ mode = "enquiry" }: { mode?: "enquiry" | "candidate" }) {
  const [state, setState] = useState<Status>({ status: "idle", message: "" });
  const [pending, setPending] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [state]);

  const collect = (form: HTMLFormElement) => {
    const d = new FormData(form);
    const values: Record<string, string> = {};
    for (const [k, val] of d.entries()) {
      const t = String(val).trim();
      if (!INTERNAL.has(k) && t) values[k] = t;
    }
    const subject =
      mode === "candidate"
        ? `CV submission – ${values.Name}${values["Desired role"] ? ` (${values["Desired role"]})` : ""}`
        : `Website enquiry – ${values.Service || "General"} – ${values.Name}`;
    return { d, values, subject };
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { d, values, subject } = collect(form);

    // Spam trap: real visitors never tick this hidden box.
    if (d.get("botcheck")) return;

    const fallback = `Please email us at ${site.email} or use WhatsApp.`;
    if (!WEB3FORMS_KEY) {
      console.error("Enquiry form: NEXT_PUBLIC_WEB3FORMS_KEY is not set, so the enquiry could not be sent.");
      setState({ status: "error", message: `Sorry, we couldn't send your message right now. ${fallback}` });
      return;
    }

    setPending(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: "3S HR Consulting Website",
          // "email" becomes the Reply-To, so replying answers the visitor directly
          email: values.Email,
          name: values.Name,
          ...values,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`);

      form.reset();
      setState({
        status: "success",
        message:
          mode === "candidate"
            ? `Thank you! We've received your details. Please also email your CV to ${site.email} so we can match you faster.`
            : "Thank you! Your enquiry has been sent. Our team will get back to you within one working day.",
      });
    } catch (err) {
      console.error("Enquiry form: sending failed", err);
      setState({ status: "error", message: `Sorry, something went wrong sending your message. Please try again, or ${fallback.toLowerCase()}` });
    } finally {
      setPending(false);
    }
  };

  const onWhatsApp = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form!;
    if (!form.reportValidity()) return;
    const { values, subject } = collect(form);
    const lines = Object.entries(values).map(([k, val]) => `${k}: ${val}`);
    window.open(`${site.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${lines.join("\n")}`)}`, "_blank", "noopener");
  };

  const field =
    "w-full rounded-none border border-ink/10 bg-white px-4 py-3.5 text-ink placeholder:text-body/50 outline-none transition focus:border-violet focus:ring-4 focus:ring-violet/10";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {/* Spam trap, hidden from people */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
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
        <button type="submit" disabled={pending} className="btn btn-primary flex-1 disabled:cursor-wait disabled:opacity-70">
          {pending ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              <Icon name="mail" className="size-4" /> {mode === "candidate" ? "Send my details" : "Send enquiry"}
            </>
          )}
        </button>
        <button type="button" onClick={onWhatsApp} className="btn flex-1 bg-[#25d366] text-white hover:-translate-y-0.5 hover:shadow-lg">
          <SocialIcon name="whatsapp" className="size-4" /> Send via WhatsApp
        </button>
      </div>
      <div ref={statusRef} className="sm:col-span-2" aria-live="polite">
        {state.status === "success" && (
          <p className="flex items-start gap-3 border-l-4 border-emerald-500 bg-emerald-50 p-4 text-sm text-ink" role="status">
            <Icon name="check" className="mt-0.5 size-5 shrink-0 text-emerald-600" strokeWidth={2.5} />
            {state.message}
          </p>
        )}
        {state.status === "error" && (
          <p className="flex items-start gap-3 border-l-4 border-red-500 bg-red-50 p-4 text-sm text-ink" role="alert">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-red-500 text-xs font-bold text-white">!</span>
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
