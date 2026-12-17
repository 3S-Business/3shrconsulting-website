import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { CheckList, PageHero, ProcessSteps, SectionHeading, ServiceCard, accentClasses } from "@/components/ui";
import { getService, services } from "@/lib/content";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: s.title, description: s.short };
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  // Only the slug-dependent body suspends; the shared shell (header, CTA, footer)
  // stays in the App Shell so one prefetch serves every /services/* link.
  return (
    <>
      <Suspense fallback={<ServiceSkeleton />}>
        <ServiceContent params={params} />
      </Suspense>
    </>
  );
}

/** Placeholder that mirrors PageHero + intro layout to avoid layout shift. */
function ServiceSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading service">
      <section className="bg-panel relative overflow-hidden">
        <div className="container-x animate-pulse py-20 sm:py-28">
          <div className="h-7 w-48 rounded-none bg-white/15" />
          <div className="mt-6 h-12 w-full max-w-3xl rounded-none bg-white/15 sm:h-16" />
          <div className="mt-3 h-12 w-2/3 max-w-2xl rounded-none bg-white/10 sm:h-16" />
          <div className="mt-6 h-5 w-full max-w-2xl rounded-none bg-white/10" />
          <div className="mt-2 h-5 w-4/5 max-w-xl rounded-none bg-white/10" />
          <div className="mt-9 flex gap-3">
            <div className="h-12 w-36 rounded-none bg-white/20" />
            <div className="h-12 w-36 rounded-none bg-white/10" />
          </div>
        </div>
      </section>
      <section className="container-x grid animate-pulse gap-12 py-20 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="size-16 rounded-none bg-mist" />
          <div className="mt-6 h-10 w-3/4 rounded-none bg-mist" />
          <div className="mt-5 h-4 w-full rounded-none bg-mist" />
          <div className="mt-2 h-4 w-11/12 rounded-none bg-mist" />
          <div className="mt-2 h-4 w-4/5 rounded-none bg-mist" />
        </div>
        <div className="h-72 rounded-none bg-mist" />
      </section>
    </div>
  );
}

async function ServiceContent({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const a = accentClasses[s.accent];
  const numbered = !s.features[0].icon;
  const related = services.filter((x) => x.slug !== s.slug && x.group === s.group).concat(services.filter((x) => x.group !== s.group)).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={s.hero.eyebrow} title={s.hero.title} highlight={s.hero.highlight} lead={s.hero.lead} image={s.image}>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-light">
            Get started <Icon name="arrow" className="size-4" />
          </Link>
          <Link href="/pricing" className="btn border-2 border-white/30 text-white hover:bg-white/10">
            View pricing
          </Link>
        </div>
      </PageHero>

      {/* Intro + price card */}
      <section className="container-x py-20">
        <div className="grid items-start gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal variant="left">
            <div className="group relative aspect-[16/9] overflow-hidden rounded-none shadow-xl shadow-ink/10">
              <Image src={s.introImage} alt={s.title} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
              <div className={`absolute inset-0 bg-gradient-to-tr ${a.grad} opacity-20 mix-blend-multiply`} />
              <span className={`absolute bottom-0 left-0 h-1.5 w-1/3 bg-gradient-to-r ${a.grad}`} />
            </div>
            <h2 className="mt-8 text-3xl font-bold sm:text-4xl">{s.title}</h2>
            <p className="mt-5 text-lg leading-relaxed">{s.intro}</p>
          </Reveal>
          {s.price ? (
            <Reveal variant="right" className="bg-panel relative overflow-hidden rounded-none p-8 text-center text-white shadow-2xl shadow-violet/25 lg:sticky lg:top-28">
              <div className="animate-blob bg-brand absolute -top-16 -right-16 size-56 opacity-50 blur-3xl" />
              <div className="relative">
                <span className="rounded-none bg-white/15 px-4 py-1 text-xs font-semibold tracking-wider uppercase">{s.price.label}</span>
                {s.price.was && <p className="mt-5 text-white/60 line-through">{s.price.was}</p>}
                <p className={`font-display text-5xl font-extrabold text-sun ${s.price.was ? "mt-1" : "mt-5"}`}>{s.price.value}</p>
                {s.price.note && <p className="mt-3 text-sm text-white/75">{s.price.note}</p>}
                <Link href="/contact" className="btn btn-light mt-8 w-full">
                  Enquire now <Icon name="arrow" className="size-4" />
                </Link>
              </div>
            </Reveal>
          ) : (
            <Reveal variant="right" className="card">
              <p className="font-display text-xl font-semibold text-ink">Tailored to your organisation</p>
              <p className="mt-3 text-sm leading-relaxed">Every engagement is scoped to your size, industry and goals. Talk to us for a proposal.</p>
              <Link href="/contact" className="btn btn-primary mt-6 w-full">
                Request a proposal <Icon name="arrow" className="size-4" />
              </Link>
            </Reveal>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="bg-mist py-20">
        <div className="container-x">
          <SectionHeading eyebrow={s.hero.eyebrow} title={s.featuresTitle} />
          <div className={`mt-14 grid gap-6 sm:grid-cols-2 ${numbered ? "lg:grid-cols-2 xl:grid-cols-2" : "lg:grid-cols-3"}`}>
            {s.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 90} className={`card group flex gap-5 ${numbered ? "items-center !p-6" : "flex-col"}`}>
                {f.icon ? (
                  <span className={`grid size-14 place-items-center rounded-none ${a.soft} ${a.text} transition duration-500 group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white`}>
                    <Icon name={f.icon} className="size-7" />
                  </span>
                ) : (
                  <span className="bg-brand grid size-14 shrink-0 place-items-center rounded-none font-display text-lg font-bold text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
                <div>
                  <h3 className="text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      {s.process && (
        <section className="container-x py-20">
          <SectionHeading eyebrow="Our process" title="How it" highlight="works." />
          <div className="mt-14">
            <ProcessSteps steps={s.process} />
          </div>
        </section>
      )}

      {/* Pricing table */}
      {s.pricingTable && (
        <section className={s.process ? "bg-mist py-20" : "py-20"}>
          <div className="container-x">
            <SectionHeading eyebrow="Pricing" title={s.pricingTable.title} />
            <div className="mx-auto mt-12 max-w-3xl space-y-3">
              {s.pricingTable.rows.map((r, i) => (
                <Reveal
                  key={r.label}
                  delay={i * 80}
                  className="group flex items-center justify-between gap-6 rounded-none border border-ink/8 bg-white px-6 py-5 shadow-sm transition hover:-translate-y-0.5 hover:border-magenta/30 hover:shadow-lg"
                >
                  <div>
                    <p className="font-semibold text-ink">{r.label}</p>
                    {r.sub && <p className="mt-1 text-sm">{r.sub}</p>}
                  </div>
                  <p className="shrink-0 text-right font-display text-xl font-bold text-gradient sm:text-2xl">{r.value}</p>
                </Reveal>
              ))}
              {s.pricingTable.note && <p className="pt-3 text-center text-sm">* {s.pricingTable.note}</p>}
            </div>
          </div>
        </section>
      )}

      {/* Bullets */}
      {s.bullets && (
        <section className="container-x py-20">
          <div className="bg-panel relative overflow-hidden rounded-none p-10 sm:p-14">
            <div className="animate-blob absolute -right-20 -bottom-20 size-80 bg-orange opacity-25 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.4fr]">
              <h2 className="text-3xl leading-tight font-bold !text-white sm:text-4xl">{s.bullets.title}</h2>
              <CheckList items={s.bullets.items} light cols={s.bullets.items.length > 6 ? 2 : 1} />
            </div>
          </div>
        </section>
      )}

      {/* Related */}
      <section className="container-x pt-10 pb-24">
        <SectionHeading eyebrow="Explore more" title="Related" highlight="services." />
        <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-3">
          {related.map((r, i) => (
            <ServiceCard key={r.slug} s={r} index={i} />
          ))}
        </div>
      </section>
    </>
  );
}
