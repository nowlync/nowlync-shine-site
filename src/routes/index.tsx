import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { capabilities, pillars, services, whyPoints } from "@/lib/site";
import heroImage from "@/assets/hero-network.jpg";
import teamImage from "@/assets/team-office.jpg";
import ctaImage from "@/assets/cta-waves.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NowLync — Connecting People to Technology" },
      {
        name: "description",
        content:
          "NowLync delivers intelligent ServiceNow solutions that drive efficiency, automation and business excellence. ITSM, ITOM, App Engine, integration and managed support from Bangalore, India.",
      },
      { property: "og:title", content: "NowLync — Connecting People to Technology" },
      {
        property: "og:description",
        content:
          "Delivering intelligent ServiceNow solutions that drive efficiency, automation and business excellence.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-accent/70 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[-20%] left-[-12%] h-[480px] w-[480px] rounded-full bg-primary/10 blur-3xl"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-20">
          <Reveal>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Sparkles className="size-3.5" />
                ServiceNow Solutions
              </span>
              <h1 className="mt-6 text-5xl font-bold leading-[1.05] text-foreground sm:text-6xl">
                Connecting People to <span className="text-gradient">Technology</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                NowLync delivers intelligent ServiceNow solutions that drive efficiency, automation
                and business excellence — helping organizations modernize their IT operations and
                unlock the full potential of the platform.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_14px_36px_-12px_var(--color-primary)] transition-all hover:bg-primary/90"
                >
                  Explore Our Services
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  Get in Touch
                </Link>
              </div>
              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
                {[
                  ["100%", "ServiceNow focused"],
                  ["4", "Core pillars"],
                  ["24×7", "Support coverage"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="sr-only">{label}</dt>
                    <dd className="font-display text-3xl font-bold text-primary">{value}</dd>
                    <dd className="mt-1 text-sm text-muted-foreground">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative mx-auto w-full max-w-xl">
              <div
                aria-hidden
                className="animate-glow absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-primary/30 via-sky/25 to-transparent blur-2xl"
              />
              <img
                src={heroImage}
                alt="Connected smart city network"
                width={1536}
                height={1024}
                className="hero-clip relative w-full rounded-[2rem] object-cover shadow-[0_40px_80px_-30px_var(--color-navy)]"
              />
              <div className="animate-float absolute -left-4 top-10 rounded-2xl border border-border bg-card/95 px-5 py-4 shadow-[0_20px_50px_-20px_var(--color-navy)] backdrop-blur sm:-left-8">
                <p className="font-display text-sm font-semibold text-foreground">
                  People · Process · Platform
                </p>
                <p className="mt-1 text-xs text-muted-foreground">One seamless delivery model</p>
              </div>
              <div className="animate-float-slow absolute -bottom-5 right-6 flex items-center gap-3 rounded-2xl border border-border bg-card/95 px-5 py-4 shadow-[0_20px_50px_-20px_var(--color-navy)] backdrop-blur">
                <span className="animate-pulse-dot inline-block size-2.5 rounded-full bg-primary" />
                <p className="text-xs font-semibold text-foreground">
                  Performance that drives business value
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pillars band */}
      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:py-20">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 100}>
              <div className="group border-l border-white/15 pl-6 transition-colors hover:border-sky">
                <pillar.icon className="size-9 text-sky transition-transform duration-300 group-hover:-translate-y-1" />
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
      </section>

      {/* Capability marquee */}
      <div className="marquee-mask overflow-hidden border-y border-border bg-secondary py-4">
        <div className="animate-marquee flex w-max items-center gap-10">
          {[...capabilities, ...capabilities].map((capability, index) => (
            <span
              key={`${capability}-${index}`}
              className="flex items-center gap-10 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground"
              aria-hidden={index >= capabilities.length}
            >
              {capability}
              <span className="size-1.5 rounded-full bg-primary/50" />
            </span>
          ))}
        </div>
      </div>

      {/* Services preview */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              What we do
            </p>
            <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
              ServiceNow expertise, end to end
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From strategy to steady-state support, we cover the full ServiceNow lifecycle so you
              get one partner for the whole journey.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, index) => (
            <Reveal key={service.slug} delay={(index % 3) * 100}>
              <article className="group h-full rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_24px_50px_-24px_var(--color-navy)]">
                <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="size-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.short}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-10">
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              View all services
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Why NowLync */}
      <section className="relative overflow-hidden bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <Reveal>
            <div className="relative">
              <img
                src={teamImage}
                alt="NowLync consultants reviewing workflows on a dashboard"
                loading="lazy"
                width={1280}
                height={864}
                className="w-full rounded-[2rem] object-cover shadow-[0_36px_70px_-30px_var(--color-navy)]"
              />
              <div className="absolute -bottom-6 -right-4 rounded-2xl bg-navy px-6 py-5 text-navy-foreground shadow-[0_24px_50px_-20px_var(--color-navy)] sm:right-8">
                <p className="font-display text-2xl font-bold text-sky">4 Pillars</p>
                <p className="text-xs text-navy-foreground/75">People · Process · Platform · Performance</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                Why NowLync
              </p>
              <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
                Deep domain expertise, a passion for innovation
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Backed by deep domain expertise and a passion for innovation, we deliver solutions
                that connect people, processes and technology seamlessly.
              </p>
              <ul className="mt-8 space-y-4">
                {whyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-foreground">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span className="text-[15px] leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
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
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 px-6 py-20 lg:flex-row lg:items-center lg:justify-between lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold sm:text-4xl">
                Ready to unlock the full potential of ServiceNow?
              </h2>
              <p className="mt-4 text-lg text-navy-foreground/80">
                Let's talk about modernizing your IT operations, automating services and driving
                measurable outcomes for your business.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-[0_16px_40px_-12px_var(--color-primary)] transition-all hover:bg-primary/90"
            >
              Start a Conversation
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
