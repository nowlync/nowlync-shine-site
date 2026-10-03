import { createFileRoute } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { Globe, Mail, MapPin, Phone, Send } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { contact } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact NowLync — Bangalore, India" },
      {
        name: "description",
        content:
          "Get in touch with NowLync — call +91 72596 70581, email info@nowlync.com or send us a message. ServiceNow solutions from Bangalore, India.",
      },
      { property: "og:title", content: "Contact NowLync — Bangalore, India" },
      {
        property: "og:description",
        content:
          "Call, email or message NowLync to talk about your ServiceNow goals. Based in Bangalore, India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const channels = [
  { icon: Phone, label: "Call us", value: contact.phone, href: contact.phoneHref },
  { icon: Mail, label: "Email us", value: contact.email, href: `mailto:${contact.email}` },
  { icon: Globe, label: "Website", value: contact.website, href: "https://www.nowlync.com" },
  { icon: MapPin, label: "Location", value: contact.location },
];

const inputClasses =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring/30";

function ContactPage() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const company = String(data.get("company") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Website enquiry from ${name}${company ? ` (${company})` : ""}`);
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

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
              Contact
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              Let's talk about your <span className="text-gradient">ServiceNow goals</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Whether you have a project in mind or just want to explore what's possible, our team
              is ready to help.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        {/* Form */}
        <Reveal>
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-border bg-card p-8 shadow-[0_24px_60px_-30px_var(--color-navy)]"
          >
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Send us a message
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Fill in the details and your email app will open with the message ready to send.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-foreground">
                  Full name <span className="text-primary">*</span>
                </span>
                <input required name="name" placeholder="Your name" className={inputClasses} />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-foreground">Company</span>
                <input name="company" placeholder="Company name" className={inputClasses} />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-foreground">
                  Work email <span className="text-primary">*</span>
                </span>
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  className={inputClasses}
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-foreground">
                  How can we help? <span className="text-primary">*</span>
                </span>
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="Tell us about your ServiceNow project or challenge..."
                  className={`${inputClasses} resize-y`}
                />
              </label>
            </div>
            <button
              type="submit"
              className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-[0_14px_36px_-12px_var(--color-primary)] transition-all hover:bg-primary/90 sm:w-auto"
            >
              Send Message
              <Send className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </Reveal>

        {/* Channels */}
        <div className="space-y-5">
          {channels.map((channel, index) => {
            const content = (
              <>
                <div className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <channel.icon className="size-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    {channel.label}
                  </p>
                  <p className="mt-1 font-semibold text-foreground">{channel.value}</p>
                </div>
              </>
            );
            return (
              <Reveal key={channel.label} delay={index * 80}>
                {channel.href ? (
                  <a
                    href={channel.href}
                    className="group flex items-center gap-5 rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_44px_-24px_var(--color-navy)]"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="group flex items-center gap-5 rounded-3xl border border-border bg-card p-6">
                    {content}
                  </div>
                )}
              </Reveal>
            );
          })}

          <Reveal delay={320}>
            <div className="rounded-3xl bg-navy p-8 text-navy-foreground">
              <p className="font-display text-lg font-semibold">Prefer a quick call?</p>
              <p className="mt-2 text-sm leading-relaxed text-navy-foreground/75">
                Reach us directly at{" "}
                <a href={contact.phoneHref} className="font-semibold text-sky hover:underline">
                  {contact.phone}
                </a>{" "}
                — we're based in {contact.location} and happy to walk through your requirements.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
