import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { CheckList, PageHero, PhotoCard, SectionHeading } from "@/components/ui";
import { clients, whyUs } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description: "3S HR Consulting is a one-stop HR solution provider in Dubai, UAE, helping start-ups, SMEs and growing companies with tailor-made HR solutions.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About 3S HR Consulting"
        title="Your HR partner,"
        highlight="every step of the way."
        lead="We're a one-stop HR solution provider in the UAE, helping start-ups, SMEs and growing companies simplify HR and build workplaces where people thrive."
        image="/images/ind-corporate.jpg"
      />

      <section className="container-x py-20">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal variant="left" className="relative">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-none shadow-2xl shadow-ink/15">
              <Image src="/images/about-team.jpg" alt="HR consultants in discussion" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-tr from-violet/30 to-transparent mix-blend-multiply" />
            </div>
            <div className="absolute -top-6 -left-4 rounded-none bg-white p-3 shadow-xl sm:-left-8">
              <Image src="/logo.png" alt="3S HR Consulting" width={659} height={428} className="h-14 w-auto" />
            </div>
            <div className="bg-panel absolute -right-4 -bottom-6 rounded-none px-6 py-4 text-white shadow-xl sm:-right-8">
              <p className="text-xs text-white/70">Based in</p>
              <p className="font-display font-bold">World Trade Centre, Dubai</p>
            </div>
          </Reveal>
          <Reveal variant="right">
            <span className="eyebrow">Who we are</span>
            <h2 className="mt-5 text-3xl leading-tight font-bold sm:text-4xl">
              Optimised HR strategies that <span className="text-gradient">simplify HR management.</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed">
              Our team of HR specialists provides consulting that streamlines both HR and core business operations. From start-ups to
              established enterprises, we partner with you on any key HR function, whether that&apos;s recruitment, compliance, policies or
              people development.
            </p>
            <p className="mt-4 leading-relaxed">
              3S HR Consulting is ready to meet your HR-related needs by providing full-service human resource consulting, tailored to
              your organisation&apos;s size, industry and goals.
            </p>
            <Link href="/services" className="btn btn-primary mt-8">
              Explore our services <Icon name="arrow" className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="bg-mist py-20">
        <div className="container-x grid gap-8 md:grid-cols-2">
          {[
            {
              image: "/images/about-vision.jpg",
              title: "Our Vision",
              text: "To reshape the HR landscape with tailor-made solutions, and to be a catalyst for organisational growth and sustainable, thriving workplaces.",
              grad: "from-magenta to-orange",
            },
            {
              image: "/images/about-mission.jpg",
              title: "Our Mission",
              text: "To be a trusted partner offering HR consulting that streamlines operations, develops talent and raises productivity, with personalised, strategic solutions for organisations of every size and industry.",
              grad: "from-violet to-sky",
            },
          ].map((v, i) => (
            <PhotoCard key={v.title} image={v.image} title={v.title} text={v.text} eyebrow={i ? "Mission" : "Vision"} delay={i * 150}>
              <span className={`mt-6 block h-1 w-16 rounded-none bg-gradient-to-r ${v.grad}`} />
            </PhotoCard>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="container-x py-20">
        <SectionHeading eyebrow="Why us" title="What makes us" highlight="different." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {whyUs.map((w, i) => (
            <PhotoCard key={w.title} image={w.image} title={w.title} text={w.text} delay={i * 120} />
          ))}
        </div>
      </section>

      {/* Clients */}
      <section className="bg-mist py-24">
        <div className="container-x">
          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="eyebrow">Our clients</span>
              <h2 className="mt-5 text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
                Trusted by businesses <span className="text-gradient">across the UAE.</span>
              </h2>
            </div>
            <p className="text-lg leading-relaxed lg:pb-2">
              From start-ups to established enterprises, companies in every sector rely on 3S HR Consulting for recruitment, HR and
              compliance support.
            </p>
          </div>

          <Reveal className="mt-14">
            <ul className="grid grid-cols-2 gap-px border border-ink/8 bg-ink/8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {clients.map((c) => (
                <li key={c.logo} className="group relative grid h-24 place-items-center bg-white p-4 sm:h-32 sm:p-6 transition-colors duration-300 hover:z-10 hover:bg-white">
                  <div className="relative h-full w-full">
                    <Image
                      src={c.logo}
                      alt={c.name}
                      fill
                      sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 45vw"
                      className="object-contain mix-blend-multiply transition duration-500 group-hover:scale-105 lg:opacity-80 lg:grayscale lg:group-hover:opacity-100 lg:group-hover:grayscale-0"
                    />
                  </div>
                  <span className="bg-brand absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
                </li>
              ))}
              <li className="bg-panel relative col-span-1 flex flex-col justify-center overflow-hidden p-6 text-white sm:col-span-3 md:col-span-3 lg:col-span-3">
                <p className="font-display text-xl font-semibold !text-white">Your company could be next.</p>
                <Link href="/contact" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-sun transition hover:gap-3">
                  Book A Consultation <Icon name="arrow" className="size-4" />
                </Link>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-24">
        <div className="bg-panel relative overflow-hidden rounded-none p-10 sm:p-14">
          <div className="animate-blob absolute -top-20 -left-20 size-80 bg-magenta opacity-25 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-2">
            <div>
              <span className="eyebrow !bg-white/10 !text-sun">Who we serve</span>
              <h2 className="mt-5 text-3xl leading-tight font-bold !text-white sm:text-4xl">From start-ups to established enterprises</h2>
              <p className="mt-4 text-white/75">
                Whether you&apos;re a start-up that needs to build a team or a small business with an established team that needs HR
                expertise, we have the right solution.
              </p>
            </div>
            <CheckList
              light
              items={[
                "Start-ups setting up HR from day one",
                "SMEs without a dedicated HR department",
                "Growing companies scaling their teams",
                "Businesses working towards Emiratisation targets",
                "Organisations needing an HR compliance health-check",
              ]}
            />
          </div>
        </div>
      </section>

    </>
  );
}
