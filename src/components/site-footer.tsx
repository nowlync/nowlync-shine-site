import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Globe, ArrowUpRight } from "lucide-react";
import { contact, services } from "@/lib/site";
import logo from "@/assets/nowlync-logo.asset.json";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="inline-block rounded-2xl bg-white p-3">
            <img src={logo.url} alt="NowLync" className="h-16 w-auto" />
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-navy-foreground/75">
            Delivering intelligent ServiceNow solutions that drive efficiency, automation and
            business excellence.
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-sky">
            Connecting People to Technology
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-sky">Company</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link to="/" className="text-navy-foreground/85 transition-colors hover:text-sky">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-navy-foreground/85 transition-colors hover:text-sky">
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="text-navy-foreground/85 transition-colors hover:text-sky"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="text-navy-foreground/85 transition-colors hover:text-sky"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-sky">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.slice(0, 5).map((service) => (
              <li key={service.slug}>
                <Link
                  to="/services"
                  className="group inline-flex items-start gap-1 text-navy-foreground/85 transition-colors hover:text-sky"
                >
                  {service.title}
                  <ArrowUpRight className="mt-0.5 size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-sky">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-sky" />
              <a href={contact.phoneHref} className="transition-colors hover:text-sky">
                {contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-sky" />
              <a href={`mailto:${contact.email}`} className="transition-colors hover:text-sky">
                {contact.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Globe className="size-4 shrink-0 text-sky" />
              <span>{contact.website}</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="size-4 shrink-0 text-sky" />
              <span>{contact.location}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-navy-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} NowLync. All rights reserved.</p>
          <p>Connecting People to Technology</p>
        </div>
      </div>
    </footer>
  );
}
