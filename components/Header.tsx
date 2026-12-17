"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Icon, SocialIcon } from "./Icon";
import { services, serviceGroups, site } from "@/lib/content";

/** Services shown in the menus (HR in a Box is left out). */
const menuServices = services.filter((s) => s.slug !== "hr-in-a-box");

const nav = [
  { href: "/services/emiratisation", label: "Emiratisation" },
  { href: "/pricing", label: "Pricing" },
  { href: "/job-seekers", label: "Job Seekers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Whether a nav href matches the current path. "Services" covers every service page except Emiratisation, which has its own item. */
function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/services") return pathname.startsWith("/services") && !pathname.startsWith("/services/emiratisation");
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Reads the current path. Kept in its own Suspense boundary so the rest of the header prerenders (cacheComponents). */
function ActiveState({ href, children }: { href: string; children: (active: boolean) => ReactNode }) {
  const pathname = usePathname() ?? "";
  return <>{children(isActive(pathname, href))}</>;
}

function WithActive({ href, children }: { href: string; children: (active: boolean) => ReactNode }) {
  return (
    <Suspense fallback={children(false)}>
      <ActiveState href={href}>{children}</ActiveState>
    </Suspense>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const close = () => {
    setMobileOpen(false);
    setMegaOpen(false);
  };

  return (
    <>
      {/* Utility bar */}
      <div className="hidden bg-ink text-white/80 lg:block">
        <div className="container-x flex h-10 items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <a href={site.phoneHref} className="flex items-center gap-1.5 transition hover:text-white">
              <Icon name="phone" className="size-3.5" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 transition hover:text-white">
              <Icon name="mail" className="size-3.5" /> {site.email}
            </a>
            <span className="flex items-center gap-1.5">
              <Icon name="pin" className="size-3.5" /> World Trade Centre, Dubai
            </span>
          </div>
          <div className="flex items-center gap-4">
            {(["facebook", "instagram", "linkedin"] as const).map((s) => (
              <a key={s} href={site.social[s]} target="_blank" rel="noopener noreferrer" aria-label={s} className="transition hover:text-white">
                <SocialIcon name={s} className="size-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-white/85 shadow-[0_8px_30px_-12px_rgba(27,20,100,0.18)] backdrop-blur-xl" : "bg-white"
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className={`container-x flex items-center justify-between transition-all duration-500 ${scrolled ? "h-16" : "h-20"}`}>
          <Link href="/" onClick={close} className="relative shrink-0" aria-label="3S HR Consulting home">
            <Image
              src="/logo.png"
              alt="3S HR Consulting – Your HR Partner"
              width={659}
              height={428}
              priority
              className={`w-auto transition-all duration-500 ${scrolled ? "h-12" : "h-16"}`}
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            <WithActive href="/services">
              {(active) => (
                <button
                  type="button"
                  onMouseEnter={() => setMegaOpen(true)}
                  onClick={() => setMegaOpen((v) => !v)}
                  aria-expanded={megaOpen}
                  className={`relative flex items-center gap-1 rounded-none px-4 py-2 text-sm font-semibold transition ${
                    megaOpen ? "bg-mist text-magenta" : active ? "text-magenta" : "text-ink hover:text-magenta"
                  }`}
                >
                  Services
                  <Icon name="chevron" className={`size-4 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`} />
                  <span
                    className={`absolute inset-x-4 bottom-1 h-0.5 origin-left rounded-none bg-brand transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0"}`}
                  />
                </button>
              )}
            </WithActive>
            {nav.map((n) => (
              <WithActive key={n.href} href={n.href}>
                {(active) => (
                  <Link
                    href={n.href}
                    onMouseEnter={() => setMegaOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`group relative rounded-none px-4 py-2 text-sm font-semibold transition hover:text-magenta ${active ? "text-magenta" : "text-ink"}`}
                  >
                    {n.label}
                    <span
                      className={`absolute inset-x-4 bottom-1 h-0.5 origin-left rounded-none bg-brand transition-transform duration-300 group-hover:scale-x-100 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                )}
              </WithActive>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/contact" className="btn btn-primary !px-6 !py-2.5">
              Book A Consultation
            </Link>
          </div>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-none bg-mist text-ink lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Icon name="menu" />
          </button>
        </div>

        {/* Mega menu */}
        <div
          className={`absolute inset-x-0 top-full hidden origin-top transition-all duration-300 lg:block ${
            megaOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
          }`}
        >
          <div className="container-x">
            <div className="border border-t-0 border-ink/8 bg-white shadow-2xl shadow-ink/15">
              <div className="grid grid-cols-3 gap-10 p-8">
                {serviceGroups.map((g) => (
                  <div key={g}>
                    <p className="border-b border-ink/8 pb-3 text-xs font-semibold tracking-[0.16em] text-magenta uppercase">{g}</p>
                    <ul className="mt-3 space-y-1">
                      {menuServices
                        .filter((s) => s.group === g)
                        .map((s) => (
                          <li key={s.slug}>
                            <WithActive href={`/services/${s.slug}`}>
                              {(active) => (
                                <Link
                                  href={`/services/${s.slug}`}
                                  onClick={close}
                                  aria-current={active ? "page" : undefined}
                                  className={`group flex items-center justify-between gap-3 border-l-2 px-3 py-2.5 transition hover:border-magenta hover:bg-mist ${
                                    active ? "border-magenta bg-mist" : "border-transparent"
                                  }`}
                                >
                                  <span className={`text-sm font-semibold group-hover:text-magenta ${active ? "text-magenta" : "text-ink"}`}>{s.title}</span>
                                  <Icon
                                    name="arrow"
                                    className="size-4 shrink-0 -translate-x-1 text-magenta opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100"
                                  />
                                </Link>
                              )}
                            </WithActive>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-ink/8 bg-mist/60 px-8 py-4">
                <p className="text-sm text-body">Not sure which service fits? Talk to our HR specialists.</p>
                <div className="flex items-center gap-6">
                  <Link href="/services" onClick={close} className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition hover:text-magenta">
                    View all services <Icon name="arrow" className="size-4" />
                  </Link>
                  <Link href="/contact" onClick={close} className="inline-flex items-center gap-1.5 text-sm font-semibold text-magenta transition hover:text-ink">
                    Free consultation <Icon name="arrow" className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-[60] overflow-hidden transition-[visibility] lg:hidden ${mobileOpen ? "visible" : "pointer-events-none invisible delay-500"}`}>
        <div
          className={`absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          onClick={close}
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-500 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-ink/8 px-5 py-4">
            <Image src="/logo.png" alt="3S HR Consulting" width={659} height={428} className="h-12 w-auto" />
            <button type="button" onClick={close} aria-label="Close menu" className="grid size-10 place-items-center rounded-none bg-mist text-ink">
              <Icon name="close" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-5 py-4" aria-label="Mobile">
            <WithActive href="/services">
              {(active) => (
                <button
                  type="button"
                  onClick={() => setMobileServices((v) => !v)}
                  className={`flex w-full items-center justify-between border-b border-ink/8 py-4 text-left font-display font-semibold ${active ? "text-magenta" : "text-ink"}`}
                  aria-expanded={mobileServices}
                >
                  Services
                  <Icon name="chevron" className={`size-5 transition-transform ${mobileServices ? "rotate-180" : ""}`} />
                </button>
              )}
            </WithActive>
            <div className={`grid transition-all duration-300 ${mobileServices ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <ul className="overflow-hidden">
                {menuServices.map((s) => (
                  <li key={s.slug}>
                    <WithActive href={`/services/${s.slug}`}>
                      {(active) => (
                        <Link
                          href={`/services/${s.slug}`}
                          onClick={close}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center gap-3 py-2.5 pl-2 text-sm ${active ? "font-semibold text-magenta" : "text-body"}`}
                        >
                          <Icon name={s.icon} className="size-4 text-magenta" />
                          {s.title}
                        </Link>
                      )}
                    </WithActive>
                  </li>
                ))}
              </ul>
            </div>
            {[{ href: "/", label: "Home" }, ...nav].map((n) => (
              <WithActive key={n.href} href={n.href}>
                {(active) => (
                  <Link
                    href={n.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={`block border-b border-ink/8 py-4 font-display font-semibold ${active ? "text-magenta" : "text-ink"}`}
                  >
                    {n.label}
                  </Link>
                )}
              </WithActive>
            ))}
          </nav>
          <div className="space-y-3 border-t border-ink/8 p-5">
            <Link href="/contact" onClick={close} className="btn btn-primary w-full">
              Book a Free Consultation
            </Link>
            <a href={site.phoneHref} className="btn btn-outline w-full">
              <Icon name="phone" className="size-4" /> {site.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
