import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { PageHero, PhotoCard, SectionHeading } from "@/components/ui";
import { emiratiTiers, getService } from "@/lib/content";

export const metadata: Metadata = {
  title: "HR Solutions Pricing",
  description: "Simple, transparent pricing for the HR Compliance Bundle, HR Manual Handbook, recruitment, Emiratisation hiring and monthly HR outsourcing in the UAE.",
};

function PriceRows({ slug }: { slug: string }) {
  const t = getService(slug)!.pricingTable!;
  return (
    <ul className="divide-y divide-ink/8">
      {t.rows.map((r) => (
        <li key={r.label} className="flex items-center justify-between gap-4 py-3.5">
          <span className="flex items-center gap-3 text-sm text-ink/85">
            <span className="size-2 shrink-0 rounded-full bg-magenta" />
            {r.label}
          </span>
          <span className={`shrink-0 font-display font-bold ${r.value.includes("Salary") || r.value.includes("Custom") ? "text-violet" : "text-ink"}`}>
            {r.value}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Perks({ items }: { items: { icon: IconName; label: string }[] }) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((p) => (
        <div key={p.label} className="rounded-none bg-mist p-3 text-center">
          <Icon name={p.icon} className="mx-auto size-6 text-magenta" />
          <p className="mt-2 text-xs leading-snug font-medium text-ink">{p.label}</p>
        </div>
      ))}
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Simple. Transparent. Powerful."
        title="HR solutions"
        highlight="pricing."
        lead="Clear, upfront pricing for every stage of your business, with no hidden costs."
        image="/images/why-compliance.jpg"
      />

      {/* One-time packages */}
      <section className="container-x py-20">
        <SectionHeading eyebrow="One-time packages" title="Build your HR foundation" highlight="the right way." />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {[
            {
              slug: "hr-compliance-bundle",
              title: "HR Compliance Bundle",
              sub: "Complete HR setup for your business",
              items: ["HR policy templates & documents", "30 HR forms & letters", "FAQs for non-HR managers", "Employment & recruitment templates", "Basic HR audit (5 employees)"],
              was: "10,000 AED",
              badge: "Limited offer",
              tag: "One-time investment",
            },
            {
              slug: "hr-manual-handbook",
              title: "HR Manual Handbook",
              sub: "Comprehensive coverage, UAE Labour Law aligned",
              items: ["Employee rights & responsibilities", "Payroll & operations", "Benefits", "Technology", "Workplace information", "Professional conduct", "Safety"],
              was: "12,000 AED",
              badge: "Special offer",
              tag: "Original price 12,000 AED",
            },
          ].map((p, i) => (
            <Reveal key={p.slug} variant={i ? "right" : "left"} className="overflow-hidden rounded-none border border-ink/8 bg-white shadow-xl shadow-ink/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl">
              <div className="group relative isolate flex min-h-52 items-end overflow-hidden bg-ink p-8 text-white">
                <Image src={`/images/svc-${p.slug}.jpg`} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-20 object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-indigo/30" />
                <span className="absolute top-6 right-6 rounded-none bg-magenta px-3 py-1 text-[11px] font-bold tracking-wider uppercase">{p.badge}</span>
                <div className="relative">
                  <div>
                    <h3 className="text-2xl font-bold !text-white">{p.title}</h3>
                    <p className="text-sm text-sun">{p.sub}</p>
                  </div>
                </div>
              </div>
              <div className="grid gap-8 p-8 sm:grid-cols-[1.2fr_1fr]">
                <ul className="space-y-3">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-sm text-ink/85">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-none bg-sun text-white">
                        <Icon name="check" className="size-3" strokeWidth={3} />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col items-center justify-center rounded-none border border-violet/20 bg-mist p-6 text-center">
                  <span className="text-xs font-semibold tracking-wider text-body uppercase">Total value</span>
                  <span className="mt-1 text-body line-through">{p.was}</span>
                  <span className="font-display text-5xl font-extrabold text-magenta">5,000</span>
                  <span className="font-display text-lg font-bold text-orange">AED</span>
                  <span className="mt-3 rounded-none bg-magenta px-3 py-1 text-xs font-bold tracking-wider text-white uppercase">{p.badge}</span>
                  <span className="mt-2 text-[11px] font-semibold text-body uppercase">No hidden costs</span>
                </div>
              </div>
              <div className="px-8 pb-8">
                <Link href={`/services/${p.slug}`} className="btn btn-primary w-full">
                  View details <Icon name="arrow" className="size-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Recruitment + Outsourcing */}
      <section className="bg-mist py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Ongoing services" title="Recruitment &" highlight="HR outsourcing." />
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <Reveal variant="left" className="card !p-8">
              <div className="flex items-center gap-4">
                <span className="relative size-20 shrink-0 overflow-hidden rounded-none shadow-lg">
                  <Image src="/images/svc-recruitment.jpg" alt="" fill sizes="80px" className="object-cover" />
                </span>
                <div>
                  <h3 className="text-2xl font-bold">Recruitment Pricing</h3>
                  <p className="text-sm">Per successful hire, by annual salary package</p>
                </div>
              </div>
              <div className="mt-6">
                <PriceRows slug="recruitment" />
              </div>
              <Perks
                items={[
                  { icon: "users", label: "End-to-end hiring" },
                  { icon: "clipboard", label: "Screening & interviews" },
                  { icon: "handshake", label: "Offer negotiation" },
                  { icon: "shield", label: "1 free replacement (3 months)" },
                ]}
              />
            </Reveal>
            <Reveal variant="right" className="card !p-8">
              <div className="flex items-center gap-4">
                <span className="relative size-20 shrink-0 overflow-hidden rounded-none shadow-lg">
                  <Image src="/images/svc-hr-outsourcing.jpg" alt="" fill sizes="80px" className="object-cover" />
                </span>
                <div>
                  <h3 className="text-2xl font-bold">HR Outsourcing (Monthly)</h3>
                  <p className="text-sm">Flexible plans based on company size</p>
                </div>
              </div>
              <div className="mt-6">
                <PriceRows slug="hr-outsourcing" />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { icon: "sparkle" as const, label: "Fully managed HR support" },
                  { icon: "target" as const, label: "Tailored to your business needs" },
                ].map((p) => (
                  <div key={p.label} className="flex items-center gap-3 rounded-none bg-mist p-3">
                    <span className="grid size-9 place-items-center rounded-none bg-violet text-white">
                      <Icon name={p.icon} className="size-4" />
                    </span>
                    <span className="text-xs font-medium text-ink">{p.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Emiratisation */}
      <section className="container-x py-20">
        <SectionHeading eyebrow="Emiratisation" title="Emirati hires," highlight="transparent pricing." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {emiratiTiers.map((t, i) => (
            <PhotoCard key={t.level} image={t.image} eyebrow={t.exp} title={`${t.level} Emirati Hires`} text={t.note} delay={i * 120}>
              <p className="mt-auto pt-6 font-display text-3xl font-bold text-gradient">{t.price}</p>
              <p className="mt-1 text-xs font-semibold tracking-wider text-body uppercase">per successful hire</p>
            </PhotoCard>
          ))}
        </div>
        <p className="mt-6 text-center text-sm">* Pricing is based on the candidate&apos;s annual salary package.</p>
      </section>

    </>
  );
}
