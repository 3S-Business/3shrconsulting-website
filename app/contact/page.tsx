import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Icon, SocialIcon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/ui";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact 3S HR Consulting in Dubai: +971 56 433 1128, admin@3shrconsulting.com. Book a free HR consultation today.",
};

export default function ContactPage() {
  const cards = [
    { icon: "phone" as const, title: "Call us", value: site.phone, href: site.phoneHref, c: "from-magenta to-[#b42fd0]" },
    { icon: "mail" as const, title: "Email us", value: site.email, href: `mailto:${site.email}`, c: "from-orange to-sun" },
    { icon: "pin" as const, title: "Visit us", value: site.address, href: `https://maps.google.com/?q=${encodeURIComponent(site.mapsQuery)}`, c: "from-violet to-sky" },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about"
        highlight="your HR needs."
        lead="Whether you're a start-up that needs a team or a business with an established team, get in touch and book your free consultation."
        image="/images/svc-emiratisation.jpg"
      />

      <section className="container-x relative z-10 -mt-8 grid gap-6 md:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 100}>
            <a href={c.href} target={c.icon === "pin" ? "_blank" : undefined} rel="noopener noreferrer" className="card group flex h-full items-start gap-4">
              <span className={`grid size-12 shrink-0 place-items-center rounded-none bg-gradient-to-br ${c.c} text-white transition group-hover:scale-110`}>
                <Icon name={c.icon} className="size-6" />
              </span>
              <span>
                <span className="block font-display font-semibold text-ink">{c.title}</span>
                <span className="mt-1 block text-sm break-words">{c.value}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </section>

      <section className="container-x py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal variant="left" className="rounded-none border border-ink/8 bg-white p-6 shadow-xl shadow-ink/5 sm:p-10">
            <span className="eyebrow">Need help?</span>
            <h2 className="mt-5 mb-8 text-3xl font-bold">We&apos;re here to assist you</h2>
            <ContactForm />
          </Reveal>
          <Reveal variant="right" className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-none border border-ink/8 shadow-lg">
              <iframe
                title="3S HR Consulting office location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=15&output=embed`}
                className="h-80 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="bg-panel rounded-none p-8 text-white">
              <p className="font-display text-xl font-semibold">Prefer to chat?</p>
              <p className="mt-2 text-sm text-white/75">Message us on WhatsApp for a quick response from our team.</p>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-[#25d366] text-white hover:-translate-y-0.5">
                <SocialIcon name="whatsapp" className="size-4" /> Open WhatsApp chat
              </a>
              <div className="mt-8 flex gap-3 border-t border-white/10 pt-6">
                {(["facebook", "instagram", "linkedin"] as const).map((s) => (
                  <a
                    key={s}
                    href={site.social[s]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s}
                    className="grid size-10 place-items-center rounded-none bg-white/10 transition hover:-translate-y-1 hover:bg-magenta"
                  >
                    <SocialIcon name={s} className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
