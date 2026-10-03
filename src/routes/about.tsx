import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Eye, Gem, Target } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { pillars, whyPoints } from "@/lib/site";
import teamImage from "@/assets/team-office.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About NowLync — ServiceNow Solutions Company" },
      {
        name: "description",
        content:
          "NowLync is an IT services company focused on ServiceNow solutions, helping organizations modernize IT operations, automate services and connect people, processes and technology.",
      },
      { property: "og:title", content: "About NowLync — ServiceNow Solutions Company" },
      {
        property: "og:description",
        content:
          "An IT services company focused on ServiceNow solutions — modernizing IT operations and automating services.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const values = ["Integrity", "Excellence", "Collaboration", "Innovation", "Customer Success"];

const beliefs = [
  {
    title: "Our Mission",
    description:
      "To deliver innovative and reliable ServiceNow solutions that empower businesses to achieve operational excellence.",
    icon: Target,
  },
  {
    title: "Our Vision",
    description:
      "To be a trusted global partner recognized for transforming businesses through ServiceNow expertise and innovation.",
    icon: Eye,
  },
  {
    title: "Our Values",
    description:
      "The principles that guide every engagement, from first workshop to steady-state support.",
    icon: Gem,
  },
];

function AboutPage() {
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
              About NowLync
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              An IT services company built around <span className="text-gradient">ServiceNow</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              NowLync is an IT services company focused on ServiceNow solutions. We help
              organizations modernize their IT operations, automate services, and unlock the full
              potential of the ServiceNow platform. Backed by deep domain expertise and a passion
              for innovation, we deliver solutions that connect people, processes, and technology
              seamlessly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-3">
          {beliefs.map((belief, index) => (
            <Reveal key={belief.title} delay={index * 100}>
              <article className="h-full rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_24px_50px_-24px_var(--color-navy)]">
                <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
                  <belief.icon className="size-6" />
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold text-foreground">
                  {belief.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  {belief.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Our values:
            </span>
            {values.map((value) => (
              <span
                key={value}
                className="rounded-full border border-primary/25 bg-accent px-4 py-1.5 text-sm font-semibold text-primary"
              >
                {value}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Pillars detail */}
      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <Reveal>
            <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">
              How we work: four pillars, one goal
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 100}>
                <div className="group border-t-2 border-white/20 pt-6 transition-colors hover:border-sky">
                  <pillar.icon className="size-8 text-sky" />
                  <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-foreground/75">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Story + image */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
        <Reveal>
          <img
            src={teamImage}
            alt="NowLync consultants collaborating on a workflow design"
            loading="lazy"
            width={1280}
            height={864}
            className="w-full rounded-[2rem] object-cover shadow-[0_36px_70px_-30px_var(--color-navy)]"
          />
        </Reveal>
        <Reveal delay={120}>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              What drives us
            </p>
            <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
              Efficiency, automation and business excellence
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Every organization runs on processes. When those processes live in spreadsheets,
              email threads and siloed tools, work slows down and value gets lost. We exist to fix
              that — bringing workflows onto the ServiceNow platform where they can be automated,
              measured and continuously improved.
            </p>
            <ul className="mt-8 space-y-4">
              {whyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                  <span className="text-[15px] leading-relaxed text-foreground">{point}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/services"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_14px_36px_-12px_var(--color-primary)] transition-colors hover:bg-primary/90"
            >
              See what we deliver
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
