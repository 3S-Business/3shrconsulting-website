import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { PageHero, SectionHeading, ServiceCard } from "@/components/ui";
import { serviceGroups, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "HR Services",
  description: "Recruitment, Emiratisation, HR outsourcing, HR in a Box, HR Manual Handbook, HR Audit and HR training for UAE businesses.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Full-service human resource consulting"
        highlight="for UAE businesses."
        lead="Whether you're a start-up that needs a team or an established business that needs HR expertise, we have a solution that fits."
        image="/images/why-client.jpg"
      >
        <Link href="/contact" className="btn btn-light">
          Book a Free Consultation <Icon name="arrow" className="size-4" />
        </Link>
      </PageHero>

      {serviceGroups.map((g, gi) => {
        const list = services.filter((s) => s.group === g);
        return (
          <section key={g} className={gi % 2 ? "bg-mist py-20" : "py-20"}>
            <div className="container-x">
              <SectionHeading align="left" eyebrow={`0${gi + 1} · ${g}`} title={g} />
              <div className="mt-10 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((s, i) => (
                  <ServiceCard key={s.slug} s={s} index={i} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="container-x py-20">
        <SectionHeading eyebrow="At a glance" title="Find the right" highlight="solution." />
        <Reveal className="mt-12 overflow-x-auto rounded-none border border-ink/8 shadow-sm">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-ink text-white">
              <tr>
                <th className="px-6 py-4 font-display font-semibold">Service</th>
                <th className="px-6 py-4 font-display font-semibold">Best for</th>
                <th className="px-6 py-4 font-display font-semibold">Pricing</th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
                <tr key={s.slug} className="border-t border-ink/8 transition hover:bg-mist">
                  <td className="px-6 py-4">
                    <Link href={`/services/${s.slug}`} className="flex items-center gap-3 font-semibold text-ink hover:text-magenta">
                      <span className="relative size-12 shrink-0 overflow-hidden rounded-none shadow-md ring-2 ring-white">
                        <Image src={s.image} alt="" fill sizes="48px" className="object-cover" />
                      </span>
                      {s.title}
                    </Link>
                  </td>
                  <td className="px-6 py-4">{s.short}</td>
                  <td className="px-6 py-4 font-semibold whitespace-nowrap text-ink">
                    {s.price ? `${s.price.label === "Starting from" ? "From " : ""}${s.price.value}` : "On request"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

    </>
  );
}
