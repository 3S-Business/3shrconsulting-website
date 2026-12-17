import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, SocialIcon } from "./Icon";
import { Reveal } from "./Reveal";
import { site, trustBadges, type Service } from "@/lib/content";

export const accentClasses: Record<Service["accent"], { bg: string; text: string; soft: string; grad: string }> = {
  magenta: { bg: "bg-magenta", text: "text-magenta", soft: "bg-magenta/10", grad: "from-magenta to-[#b42fd0]" },
  orange: { bg: "bg-orange", text: "text-orange", soft: "bg-orange/10", grad: "from-orange to-sun" },
  violet: { bg: "bg-violet", text: "text-violet", soft: "bg-violet/10", grad: "from-violet to-indigo" },
  sky: { bg: "bg-sky", text: "text-sky", soft: "bg-sky/10", grad: "from-sky to-violet" },
};

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  lead,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  lead?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <span className={`eyebrow ${light ? "!bg-white/10 !text-sun" : ""}`}>{eyebrow}</span>}
      <h2 className={`mt-5 text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl ${light ? "!text-white" : ""}`}>
        {title} {highlight && <span className="text-gradient animate-gradient">{highlight}</span>}
      </h2>
      {lead && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/75" : ""}`}>{lead}</p>}
    </Reveal>
  );
}

/** Decorative animated gradient blobs (echoing the brochure's corner swooshes). */
export function Blobs({ variant = "light" }: { variant?: "light" | "dark" }) {
  const o = variant === "dark" ? "opacity-40" : "opacity-30";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className={`animate-blob absolute -top-32 -left-24 size-[28rem] bg-gradient-to-br from-magenta to-[#9b2fc9] blur-3xl ${o}`} />
      <div className={`animate-blob absolute top-10 -right-32 size-[26rem] bg-gradient-to-br from-orange to-sun blur-3xl [animation-delay:-5s] ${o}`} />
      <div className={`animate-blob absolute -bottom-40 left-1/3 size-[30rem] bg-gradient-to-br from-violet to-sky blur-3xl [animation-delay:-9s] ${o}`} />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  lead,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  lead?: string;
  /** Optional background photo; falls back to the animated brand panel. */
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-panel relative isolate overflow-hidden text-white">
      {image ? (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" quality={85} className="animate-kenburns -z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/80 to-indigo/40" aria-hidden="true" />
          <div className="bg-brand absolute -right-32 -bottom-40 -z-10 size-[28rem] rounded-full opacity-25 blur-3xl" aria-hidden="true" />
        </>
      ) : (
        <>
          <Blobs variant="dark" />
          <Image
            src="/logo-mark.png"
            alt=""
            width={600}
            height={600}
            className="animate-float pointer-events-none absolute -right-16 -bottom-24 w-[26rem] opacity-15 sm:w-[34rem]"
          />
        </>
      )}
      <div className="container-x hero-in relative py-20 sm:py-28">
        <span className="eyebrow !bg-white/10 !text-sun">{eyebrow}</span>
        <h1 className="mt-6 max-w-4xl text-4xl leading-[1.1] font-bold !text-white sm:text-5xl lg:text-6xl">
          {title} {highlight && <span className="text-gradient animate-gradient block">{highlight}</span>}
        </h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{lead}</p>}
        {children && <div className="mt-9">{children}</div>}
      </div>
      <svg className="absolute -bottom-px left-0 w-full text-white" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 60V30C240 0 480 0 720 25s480 30 720 0v35Z" />
      </svg>
    </section>
  );
}

export function ServiceCard({ s, index = 0, tall = false }: { s: Service; index?: number; tall?: boolean }) {
  const a = accentClasses[s.accent];
  return (
    <Reveal delay={(index % 3) * 90} className="h-full">
      <article className="group flex h-full flex-col">
        <Link
          href={`/services/${s.slug}`}
          className={`relative block overflow-hidden rounded-none bg-ink shadow-[0_18px_40px_-20px_rgba(27,20,100,0.45)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_60px_-24px_rgba(91,79,208,0.6)] ${
            tall ? "aspect-[4/3.4]" : "aspect-[4/3]"
          }`}
          aria-label={s.title}
        >
          <Image
            src={s.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-tr ${a.grad} opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-50`}
            aria-hidden="true"
          />
        </Link>

        <div className="flex flex-1 flex-col pt-7">
          <span className={`block h-1 w-10 rounded-none bg-gradient-to-r ${a.grad} transition-all duration-500 group-hover:w-20`} />
          <h3 className="mt-4 text-2xl leading-snug font-semibold">
            <Link href={`/services/${s.slug}`} className="transition-colors hover:text-magenta">
              {s.title}
            </Link>
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-body">{s.short}</p>
          {s.price && (
            <p className="mt-4 text-xs font-semibold tracking-wide text-orange uppercase">
              {s.price.label === "Starting from" ? "From " : ""}
              {s.price.value}
            </p>
          )}
          <div className="mt-auto flex justify-center pt-8">
            <Link href="/contact" className="btn btn-primary px-8">
              Book a Consultation
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/** Card with a photo header that zooms on hover. */
export function PhotoCard({
  image,
  title,
  text,
  eyebrow,
  delay = 0,
  dark = false,
  children,
}: {
  image: string;
  title: string;
  text?: string;
  eyebrow?: string;
  delay?: number;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <article
        className={`group flex h-full flex-col overflow-hidden rounded-none transition-all duration-500 hover:-translate-y-1.5 ${
          dark
            ? "border border-white/10 bg-white/5 backdrop-blur hover:bg-white/10"
            : "border border-ink/8 bg-white shadow-[0_8px_24px_-12px_rgba(27,20,100,0.15)] hover:shadow-[0_24px_48px_-20px_rgba(91,79,208,0.35)]"
        }`}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          <div className="bg-brand absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
          {eyebrow && (
            <span className="absolute bottom-4 left-5 rounded-none bg-white/90 px-3 py-1 text-[11px] font-bold tracking-wider text-magenta uppercase">
              {eyebrow}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-7">
          <h3 className={`text-xl font-semibold ${dark ? "!text-white" : ""}`}>{title}</h3>
          {text && <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/70" : ""}`}>{text}</p>}
          {children}
        </div>
      </article>
    </Reveal>
  );
}

/** Photo tile with a label, used for industries. */
export function ImageTile({ image, label, index = 0 }: { image: string; label: string; index?: number }) {
  return (
    <Reveal variant="zoom" delay={(index % 5) * 80}>
      <div className="group relative isolate aspect-[4/5] overflow-hidden rounded-none bg-ink">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
          className="-z-20 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent transition-colors duration-500 group-hover:from-magenta/90" />
        <p className="absolute inset-x-0 bottom-0 p-5 font-display text-base font-semibold text-white">
          {label}
          <span className="bg-sun mt-2 block h-0.5 w-6 rounded-none transition-all duration-500 group-hover:w-12" />
        </p>
      </div>
    </Reveal>
  );
}

export function Marquee() {
  const items = [...trustBadges, ...trustBadges];
  return (
    <div className="group relative overflow-hidden border-y border-ink/8 bg-mist py-5">
      <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-mist" />
      <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-mist" />
      <div className="animate-marquee flex w-max gap-12 group-hover:[animation-play-state:paused]">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-3 font-display text-sm font-semibold whitespace-nowrap text-ink">
            <span className="bg-brand grid size-6 place-items-center rounded-none text-white">
              <Icon name="check" className="size-3.5" strokeWidth={3} />
            </span>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {steps.map((st, i) => (
        <Reveal as="li" key={st.title} delay={i * 110} className="card group">
          <span className="font-display text-6xl leading-none font-bold text-ink/5 transition-colors duration-500 group-hover:text-magenta/15">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 text-lg font-semibold">{st.title}</h3>
          <p className="mt-2 text-sm leading-relaxed">{st.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with 3S HR Consulting on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl shadow-[#25d366]/30 transition hover:scale-110"
    >
      <span className="animate-pulse-ring absolute inset-0 rounded-full bg-[#25d366]" />
      <SocialIcon name="whatsapp" className="relative size-7" />
      <span className="pointer-events-none absolute right-full mr-3 rounded-none bg-ink px-4 py-2 text-xs font-semibold whitespace-nowrap opacity-0 transition group-hover:opacity-100">
        Hello 👋 Can we help you?
      </span>
    </a>
  );
}

export function CheckList({ items, light = false, cols = 1 }: { items: string[]; light?: boolean; cols?: 1 | 2 }) {
  return (
    <ul className={`grid gap-3 ${cols === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((it, i) => (
        <Reveal as="li" key={it} delay={i * 60} className="flex items-start gap-3">
          <span className="bg-brand mt-0.5 grid size-6 shrink-0 place-items-center rounded-none text-white">
            <Icon name="check" className="size-3.5" strokeWidth={3} />
          </span>
          <span className={light ? "text-white/85" : "text-ink/85"}>{it}</span>
        </Reveal>
      ))}
    </ul>
  );
}
