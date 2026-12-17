import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { GoogleReviews } from "@/components/GoogleReviews";
import { Blobs, CheckList, ImageTile, Marquee, PhotoCard, ProcessSteps, SectionHeading, ServiceCard } from "@/components/ui";
import { emiratiTiers, getService, industries, services, whyUs } from "@/lib/content";



export default function Home() {
  const recruitment = getService("recruitment")!;

  return (
    <>
      {/* HERO: text on dark ink, meeting photo on the right fading into it */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div className="absolute inset-y-0 right-0 -z-20 w-full overflow-hidden lg:w-[64%]">
          <Image
            src="/images/hero-meeting.jpg"
            alt="HR consultants meeting with a client around a table"
            fill
            priority
            quality={90}
            sizes="(min-width: 1024px) 64vw, 100vw"
            className="animate-kenburns object-cover object-[78%_center]"
          />
          {/* Light ink tint so the bright office photo sits with the dark hero and separates from the white header */}
          <div className="absolute inset-0 hidden bg-gradient-to-b from-ink/45 via-ink/15 to-ink/35 lg:block" aria-hidden="true" />
          {/* Fade the photo into the ink background on the left (desktop) */}
          <div className="absolute inset-y-0 -left-px hidden w-3/5 bg-gradient-to-r from-ink via-ink/60 to-transparent lg:block" aria-hidden="true" />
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

      {/* ABOUT */}
      <section className="container-x py-24">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal variant="left" className="relative pb-8 sm:pr-10">
            <div className="group relative aspect-[4/3] overflow-hidden shadow-2xl shadow-ink/15">
              <Image
                src="/images/about-team.jpg"
                alt="3S HR consultants in a meeting"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-violet/25 to-transparent mix-blend-multiply" />
            </div>
            <div className="bg-panel absolute right-0 bottom-0 max-w-[16rem] p-6 text-white shadow-xl">
              <Icon name="pin" className="size-6 text-sun" />
              <p className="mt-3 text-xs tracking-wider text-white/70 uppercase">Based in</p>
              <p className="font-display text-lg leading-snug font-bold !text-white">World Trade Centre, Dubai</p>
            </div>
            <span className="bg-brand absolute top-0 -left-3 h-24 w-1.5 sm:-left-5" aria-hidden="true" />
          </Reveal>

          <Reveal variant="right">
            <span className="eyebrow">About us</span>
            <h2 className="mt-5 text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
              Your one-stop <span className="text-gradient">HR partner in the UAE.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed">
              Welcome to 3S HR Consulting, where we believe in the power of optimized HR strategies to transform businesses. Our team of
              seasoned HR specialists is dedicated to guiding you through every step of your HR journey.
            </p>
            <p className="mt-4 leading-relaxed">
              From startups to established enterprises, we’re here to simplify HR management, boost efficiency, and foster a culture of
              success. Together, let’s navigate the path towards your business’s HR excellence and growth.
            </p>
            <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {[
                { icon: "users" as const, title: "Recruitment experts", text: "From junior hires to senior leaders." },
                { icon: "flag" as const, title: "Emiratisation support", text: "Meet your targets with confidence." },
                { icon: "scale" as const, title: "Labour Law compliant", text: "Policies and processes, done right." },
                { icon: "handshake" as const, title: "Tailored to you", text: "Solutions sized to your business." },
              ].map((f) => (
                <li key={f.title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center bg-magenta/10 text-magenta">
                    <Icon name={f.icon} className="size-5" />
                  </span>
                  <span>
                    <span className="block font-display font-semibold text-ink">{f.title}</span>
                    <span className="mt-0.5 block text-sm">{f.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn btn-primary mt-10">
              More about us <Icon name="arrow" className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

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
