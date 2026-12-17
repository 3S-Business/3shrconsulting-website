import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import Image from "next/image";
import { PageHero, SectionHeading } from "@/components/ui";
import { GoogleReviews } from "@/components/GoogleReviews";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Job Seekers",
  description: "Looking for your next role in the UAE? Submit your CV to 3S HR Consulting, including opportunities for Emirati talent.",
};

const steps = [
  { icon: "file" as const, title: "Share your details", text: "Send us your CV and tell us about the role you're looking for." },
  { icon: "search-user" as const, title: "We match you", text: "Our team matches your profile with suitable opportunities across the UAE." },
  { icon: "chat" as const, title: "Interview support", text: "We prepare you for interviews and keep you updated at every stage." },
  { icon: "handshake" as const, title: "Land the offer", text: "We help with offer negotiation and a smooth onboarding." },
];

export default function JobSeekersPage() {
  return (
    <>
      <PageHero
        eyebrow="For Job Seekers"
        title="Take the next step"
        highlight="in your career."
        lead="We connect talented professionals, including Emirati graduates and experienced specialists, with growing businesses across the UAE."
        image="/images/job-seekers.jpg"
      >
        <a href="#submit-cv" className="btn btn-light">
          Submit your CV <Icon name="arrow" className="size-4 rotate-90" />
        </a>
      </PageHero>

      <section className="container-x py-20">
        <SectionHeading eyebrow="How it works" title="Your journey" highlight="with us." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 110} className="card group text-center">
              <span className="bg-brand mx-auto grid size-16 place-items-center rounded-none text-white transition duration-500 group-hover:rotate-6">
                <Icon name={s.icon} className="size-7" />
              </span>
              <p className="mt-2 font-display text-xs font-bold text-magenta">STEP {i + 1}</p>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-orange/10 via-magenta/5 to-violet/10 py-16">
        <Reveal className="container-x flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
          <span className="relative h-40 w-full shrink-0 overflow-hidden rounded-none shadow-xl md:h-36 md:w-56">
            <Image src="/images/svc-emiratisation.jpg" alt="Dubai skyline" fill sizes="(min-width: 768px) 224px, 100vw" className="object-cover" />
            <span className="absolute inset-0 bg-gradient-to-tr from-orange/40 to-transparent mix-blend-multiply" />
          </span>
          <div className="flex-1">
            <h2 className="text-2xl font-bold">Emirati talent: build your career with purpose</h2>
            <p className="mt-2">
              We work with leading UAE employers to place Emirati professionals, from fresh graduates to senior specialists, in meaningful
              roles that support UAE Vision 2031.
            </p>
          </div>
        </Reveal>
      </section>

      <section id="submit-cv" className="container-x scroll-mt-24 py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal variant="left">
            <span className="eyebrow">Submit your CV</span>
            <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
              Let&apos;s find your <span className="text-gradient">next opportunity.</span>
            </h2>
            <p className="mt-5 leading-relaxed">
              Fill in your details and we&apos;ll open an email to our recruitment team. Simply attach your CV and send. You can also email
              your CV directly to <a href={`mailto:${site.email}`} className="font-semibold text-magenta">{site.email}</a>.
            </p>
            <ul className="mt-8 space-y-4 text-sm">
              {["Your details are treated as 100% confidential", "Opportunities from junior to executive and director roles", "Sectors: IT, banking, aviation, hospitality, oil & gas and more"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <Icon name="check-badge" className="size-5 shrink-0 text-violet" /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal variant="right" className="rounded-none border border-ink/8 bg-white p-6 shadow-xl shadow-ink/5 sm:p-10">
            <ContactForm mode="candidate" />
          </Reveal>
        </div>
      </section>

      <GoogleReviews
        eyebrow="Success stories"
        title="Candidates we've"
        highlight="helped."
        lead="Professionals across the UAE trust 3S HR Consulting to guide them into the right role."
      />
    </>
  );
}
