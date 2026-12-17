import Image from "next/image";
import Link from "next/link";
import { Icon, SocialIcon } from "./Icon";
import { services, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-ink relative overflow-hidden text-white/70">
      <div className="bg-brand absolute -top-40 -left-40 size-96 rounded-full opacity-20 blur-3xl" />
      <div className="absolute -right-32 -bottom-32 size-96 rounded-full bg-orange opacity-10 blur-3xl" />

      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="inline-block rounded-none bg-white p-3">
            <Image src="/logo.jpg" alt="3S HR Consulting" width={698} height={495} className="h-16 w-auto" />
          </div>
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            A one-stop HR solution provider in the UAE, helping start-ups, SMEs and growing companies build their HR foundation the right way.
          </p>
          <div className="mt-6 flex gap-3">
            {(["facebook", "instagram", "linkedin"] as const).map((s) => (
              <a
                key={s}
                href={site.social[s]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s}
                className="grid size-10 place-items-center rounded-none bg-white/10 transition hover:-translate-y-1 hover:bg-magenta hover:text-white"
              >
                <SocialIcon name={s} className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="font-display font-semibold text-white">Services</p>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="transition hover:text-sun">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display font-semibold text-white">Company</p>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              ["/about", "About Us"],
              ["/services", "All Services"],
              ["/pricing", "Pricing"],
              ["/job-seekers", "Job Seekers"],
              ["/contact", "Contact Us"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="transition hover:text-sun">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display font-semibold text-white">Get in touch</p>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={site.phoneHref} className="flex gap-3 transition hover:text-white">
                <Icon name="phone" className="size-5 shrink-0 text-magenta" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 transition hover:text-white">
                <Icon name="mail" className="size-5 shrink-0 text-orange" /> {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="pin" className="size-5 shrink-0 text-sky" /> {site.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>© 2026 3S HR Consulting. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>UAE Labour Law Compliant</span>
            <span>MOHRE Compliant</span>
            <span>100% Confidential</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
