import Link from "next/link";
import { MapPin } from "@phosphor-icons/react/dist/ssr";
import {
  footerNav,
  legalNav,
  site,
  treatmentNav,
} from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-navy-deep text-ivory">
      <div className="container-shell py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="eyebrow text-gold">Lumen Dental Studio</p>
            <p className="heading-5 mt-4 max-w-sm text-ivory">
              Thoughtful dental care, explained clearly at every step.
            </p>
            <p className="body-6 mt-4 max-w-sm text-ivory/65">
              {site.shortIntro}
            </p>
            <p className="caption-3 mt-6 inline-flex items-start gap-2 text-gold">
              <MapPin size={16} weight="regular" aria-hidden="true" />
              <span>
                {site.addressLine}
                <br />
                {site.addressCity}
              </span>
            </p>
          </div>

          <div>
            <p className="caption-3 text-gold">Explore</p>
            <ul className="mt-4 space-y-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="caption-2 text-ivory/75 transition-colors duration-200 ease-premium hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="caption-3 text-gold">Treatments</p>
            <ul className="mt-4 space-y-3">
              {treatmentNav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="caption-2 text-ivory/75 transition-colors duration-200 ease-premium hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="caption-3 text-gold">Visit and contact</p>
            <p className="body-6 mt-4 text-ivory/75">{site.openingHours}</p>
            <a
              href={`mailto:${site.email}`}
              className="caption-2 mt-4 block text-ivory/75 transition-colors duration-200 ease-premium hover:text-gold"
            >
              {site.email}
            </a>
            <a
              href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
              className="caption-2 mt-2 block text-ivory/75 transition-colors duration-200 ease-premium hover:text-gold"
            >
              {site.phone}
            </a>
            <p className="caption-3 mt-6 text-ivory/45">
              Social links can be added once clinic profiles are confirmed.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="caption-2 text-ivory/50">
            © 2026 {site.name}. Demonstration website.
          </p>
          <ul className="flex flex-wrap gap-5">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="caption-2 text-ivory/60 transition-colors duration-200 ease-premium hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="caption-2 mt-6 max-w-3xl text-ivory/35">{site.demoNotice}</p>
      </div>
    </footer>
  );
}
