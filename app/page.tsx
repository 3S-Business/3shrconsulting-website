import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { GoogleReviews } from "@/components/GoogleReviews";
import { Blobs, CheckList, ImageTile, Marquee, PhotoCard, ProcessSteps, SectionHeading, ServiceCard } from "@/components/ui";
import { emiratiTiers, getService, industries, services, whyUs } from "@/lib/content";



export default function Home() {
  const recruitment = getService("recruitment")!;
  const box = getService("hr-in-a-box")!;

  return (
    <>
      {/* HERO: text on dark ink, Dubai sunset photo on the right fading into it */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[64%]">
          <Image
            src="/images/hero-dubai-sunset.jpg"
            alt="Dubai skyline with the Burj Khalifa at sunset"
            fill
            priority
            quality={90}
            sizes="(min-width: 1024px) 64vw, 100vw"
            className="animate-kenburns object-cover object-[60%_center]"
          />
          {/* Fade the photo into the ink background on the left (desktop) */}
          <div className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-ink to-transparent lg:block" aria-hidden="true" />
        </div>
        {/* Mobile / tablet: darken the full-bleed photo so text stays readable */}
        <div className="absolute inset-0 -z-10 bg-ink/75 lg:hidden" aria-hidden="true" />
        {/* Soft brand tint over the photo */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/50 via-transparent via-40% to-transparent" aria-hidden="true" />

        <div className="container-x flex min-h-[calc(100svh-7.5rem)] items-center py-20 lg:min-h-[680px] lg:py-28">
          <div className="hero-in max-w-2xl">
            <h1 className="text-[2.35rem] leading-[1.1] !text-white sm:text-6xl lg:text-7xl">
              <span className="block font-bold">Great Businesses</span>
              <span className="block font-light">Are Built by</span>
              <span className="text-gradient animate-gradient block font-bold">Great People</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
              Find skilled candidates, rewarding careers and the HR solutions your UAE business needs to grow with confidence.
            </p>
            <div className="mt-10">
              <Link href="/contact" className="btn btn-primary px-10 py-4 text-base">
                Book A Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* SERVICES */}
      <section className="container-x py-24">
        <SectionHeading
          eyebrow="Our Services"
          title="Full-service HR,"
          highlight="tailored to you."
          lead="Partner with us for any key HR function. Our specialists streamline your HR and core business operations so you can focus on growth."
        />
        <div className="mt-14 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} s={s} index={i} />
          ))}
        </div>
      </section>

      {/* STATS / WHY US */}
      <section className="bg-panel relative overflow-hidden py-24 text-white">
        <Blobs variant="dark" />
        <div className="container-x relative">
          <SectionHeading
            light
            eyebrow="Why 3S HR Consulting"
            title="Simple. Transparent."
            highlight="Powerful."
            lead="Clear pricing, no hidden costs and solutions built around UAE Labour Law, delivered by HR specialists who care about your success."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {whyUs.map((w, i) => (
              <PhotoCard key={w.title} dark image={w.image} title={w.title} text={w.text} delay={i * 120} />
            ))}
          </div>
        </div>
      </section>

      {/* EMIRATISATION SPOTLIGHT */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-b from-white to-mist" aria-hidden="true" />
        <div className="container-x">
          <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <Reveal variant="left">
              <span className="eyebrow !bg-orange/10 !text-orange">
                <Icon name="flag" className="size-3.5" /> Supporting UAE Vision 2031
              </span>
              <h2 className="mt-5 text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
                <span className="bg-gradient-to-r from-magenta to-orange bg-clip-text text-transparent">Emiratisation</span> recruitment
                services
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed">
                Empowering UAE talent. Building a stronger nation. We connect you with qualified, motivated Emirati talent and keep you
                fully compliant with MOHRE and NAFIS requirements.
              </p>
            </Reveal>
            <Reveal variant="right">
              <CheckList
                items={[
                  "Access to a pre-screened Emirati talent pool",
                  "Emiratisation strategy & planning support",
                  "MOHRE compliance & documentation assistance",
                  "Onboarding & retention support",
                ]}
              />
              <Link href="/services/emiratisation" className="btn btn-primary mt-8">
                Explore Emiratisation <Icon name="arrow" className="size-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {emiratiTiers.map((t, i) => (
              <Reveal key={t.level} delay={i * 120} className="h-full">
                <Link
                  href="/services/emiratisation"
                  className="group flex h-full flex-col overflow-hidden border border-ink/8 bg-white shadow-[0_8px_24px_-12px_rgba(27,20,100,0.15)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-24px_rgba(91,79,208,0.45)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={t.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-tr ${t.grad} opacity-25 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-45`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 via-50% to-transparent" />
                    <span className="absolute bottom-5 left-6 inline-flex items-center gap-2 bg-white px-3 py-1.5 text-xs font-semibold text-ink">
                      <Icon name="clock" className="size-3.5 text-magenta" /> {t.exp} experience
                    </span>
                  </div>
                  <span className={`block h-1 w-full origin-left scale-x-0 bg-gradient-to-r ${t.grad} transition-transform duration-500 group-hover:scale-x-100`} />
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-xl font-semibold">{t.level} Hires</h3>
                    <p className="mt-2 text-[15px] leading-relaxed">{t.note}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-magenta">
                      Learn more <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HR IN A BOX FEATURE */}
      <section className="bg-mist py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal variant="left" className="relative isolate overflow-hidden rounded-none bg-ink p-10 text-white shadow-2xl shadow-violet/30">
            <Image src={box.image} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="-z-20 object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink/95 via-indigo/85 to-[#6a2bc9]/75" />
            <div className="animate-blob bg-brand absolute -top-20 -right-20 -z-10 size-72 opacity-40 blur-3xl" />
            <div className="relative">
              <span className="rounded-none border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase backdrop-blur">
                Complete HR toolkit
              </span>
              <p className="mt-6 font-display text-4xl font-bold">HR in a Box</p>
              <p className="mt-2 text-sun">Complete HR setup for your business</p>
              <div className="mt-8 rounded-none bg-white p-6 text-center text-ink">
                <span className="rounded-none bg-gradient-to-r from-violet to-orange px-4 py-1 text-xs font-semibold text-white uppercase">
                  One-time investment
                </span>
                <p className="mt-4 text-sm text-body">
                  Total value <span className="line-through">10,000 AED</span>
                </p>
                <p className="font-display text-6xl font-extrabold text-magenta">
                  5,000 <span className="text-2xl text-orange">AED</span>
                </p>
                <p className="mt-3 inline-block rounded-none bg-magenta px-4 py-1.5 text-xs font-bold tracking-wider text-white uppercase">Limited offer</p>
                <p className="mt-2 text-xs font-semibold text-body uppercase">No hidden costs</p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading align="left" eyebrow="Best value" title="All the HR essentials." highlight="One complete solution." lead={box.intro} />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {box.features.map((f, i) => (
                <Reveal key={f.title} delay={i * 70} className="flex gap-4 rounded-none bg-white p-4 shadow-sm transition hover:shadow-md">
                  <span className="grid size-10 shrink-0 place-items-center rounded-none bg-magenta/10 text-magenta">
                    <Icon name={f.icon ?? "check"} className="size-5" />
                  </span>
                  <p className="self-center font-semibold text-ink">{f.title}</p>
                </Reveal>
              ))}
            </div>
            <Link href="/services/hr-in-a-box" className="btn btn-primary mt-10">
              Get your HR in a Box <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="container-x py-24">
        <SectionHeading
          eyebrow="How we hire"
          title="Our recruitment process,"
          highlight="end to end."
          lead="From junior positions to executive and director roles, a proven process to bring the right people into your business."
        />
        <div className="mt-14">
          <ProcessSteps steps={recruitment.process!} />
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="container-x py-20">
        <SectionHeading eyebrow="Industries" title="Talent for every" highlight="industry." />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {industries.map((ind, i) => (
            <ImageTile key={ind.name} image={ind.image} label={ind.name} index={i} />
          ))}
        </div>
      </section>

      {/* REVIEWS: live from Google when configured, otherwise the testimonials */}
      <GoogleReviews />

    </>
  );
}
