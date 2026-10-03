import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { services } from "@/lib/site";
import ctaImage from "@/assets/cta-waves.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — ServiceNow Implementation, Automation & Support | NowLync" },
      {
        name: "description",
        content:
          "ITSM, ITOM, ITBM, CSM, HR service delivery, App Engine, integration and managed ServiceNow support — NowLync covers the full platform lifecycle.",
      },
      {
        property: "og:title",
        content: "Services — ServiceNow Implementation, Automation & Support | NowLync",
      },
      {
        property: "og:description",
        content:
          "From ITSM and ITOM to App Engine and managed support — NowLync covers the full ServiceNow lifecycle.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const steps = [
  {
    title: "Discover",
    description:
      "We assess your current processes, systems and pain points to define the right scope and success metrics.",
  },
  {
    title: "Design",
    description:
      "Solution architecture and process design grounded in ServiceNow best practice — not heavy customization.",
  },
  {
    title: "Deploy",
    description:
      "Agile delivery with clear milestones: configure, test, migrate data and launch with your teams.",
  },
  {
    title: "Drive",
    description:
      "Adoption, analytics and continuous improvement keep the platform delivering measurable value.",
  },
];

function ServicesPage() {
  return (
    <>
      {/* Page hero */}
      <section className="relative overflow-hidden border-b border-border bg-secondary">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 right-[-8%] h-[420px] w-[420px] rounded-full bg-accent/70 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              Our Services
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              Everything ServiceNow, <span className="text-gradient">delivered right</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Whether you're starting your ServiceNow journey or scaling an established platform,
              we bring the expertise to implement, integrate and run it with confidence.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services grid */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 2) * 100}>
              <article className="group flex h-full flex-col rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_24px_50px_-24px_var(--color-navy)]">
                <div className="flex items-center gap-4">
                  <div className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <service.icon className="size-6" />
                  </div>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    {service.title}
                  </h2>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-foreground">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Delivery model */}
      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <Reveal>
            <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">
              A delivery model built for outcomes
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-navy-foreground/80">
              Every engagement follows the same proven rhythm — so you always know what's next and
              what success looks like.
            </p>
          </Reveal>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 100}>
                <li className="relative border-t-2 border-white/20 pt-6 transition-colors hover:border-sky">
                  <span className="font-display text-4xl font-bold text-sky/40">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold uppercase tracking-wide">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-foreground/75">
                    {step.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA band */}
      <section className="relative overflow-hidden bg-navy text-navy-foreground">
        <img
          src={ctaImage}
          alt=""
          aria-hidden
          loading="lazy"
          width={1920}
          height={640}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 px-6 py-20 lg:flex-row lg:items-center lg:justify-between">
          <Reveal>
            <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">
              Not sure where to start? Let's assess your platform.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-[0_16px_40px_-12px_var(--color-primary)] transition-all hover:bg-primary/90"
            >
              Book a Consultation
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
