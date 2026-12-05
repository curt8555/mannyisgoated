import Link from "next/link";
import Logo from "./Logo";
import { services, site } from "@/content/site";
import { Arrow } from "./ui";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-midnight pb-24 text-ivory md:pb-0">
      <div className="wrap pt-24 lg:pt-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <p className="display-lg lg:col-span-8" data-reveal="lines">
            <span className="rl block overflow-hidden"><span>Every guest remembers</span></span>
            <span className="rl block overflow-hidden"><span className="italic text-silver">how the evening began.</span></span>
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end" data-reveal>
            <Link href="/quote" className="btn btn-primary">
              Request a Quote <Arrow />
            </Link>
            <a href={site.phone.href} className="btn btn-ghost">
              {site.phone.display}
            </a>
          </div>
        </div>

        <div className="hairline mt-20 lg:mt-28" />

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-4">
            <Link href="/" aria-label="USA Valet Parking, home" className="inline-block h-14">
              <Logo className="h-full" />
            </Link>
            <address className="mt-8 not-italic leading-relaxed text-silver">
              {site.legalName}
              <br />
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postalCode}
              <br />
              <a href={site.phone.href} className="mt-2 inline-block text-ivory link-line">
                {site.phone.display}
              </a>
            </address>
          </div>

          <FooterCol title="Services" className="lg:col-span-3">
            {services.map((s) => (
              <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                {s.name}
              </FooterLink>
            ))}
            <FooterLink href="/services#paperless">Paperless Valet</FooterLink>
          </FooterCol>

          <FooterCol title="Company" className="lg:col-span-2">
            <FooterLink href="/about">About Us</FooterLink>
            <FooterLink href="/service-areas">Service Areas</FooterLink>
            <FooterLink href="/careers">Careers</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
            <FooterLink href="/quote">Request a Quote</FooterLink>
          </FooterCol>

          <FooterCol title="Guests" className="lg:col-span-3">
            <FooterLink href={site.forms.receipt} external>
              Request a receipt
            </FooterLink>
            <FooterLink href={site.forms.ticket} external>
              Parking ticket after valet
            </FooterLink>
            <FooterLink href={site.forms.message} external>
              Send us a message
            </FooterLink>
          </FooterCol>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-steel md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName}. Serving Sacramento, Napa, the Peninsula and surrounding areas since {site.founded}.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-ivory">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-ivory">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* oversized monogram watermark */}
      <p aria-hidden="true" className="pointer-events-none select-none whitespace-nowrap px-[var(--gutter)] font-display text-[22vw] leading-[0.78] tracking-[-0.04em] text-white/[0.035]">
        Since 2003
      </p>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="label text-steel">{title}</h2>
      <ul className="mt-6 space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="text-ivory/85 transition-colors hover:text-ivory">
          {children}
          <span className="sr-only"> (opens in a new tab)</span>
          <span aria-hidden="true" className="ml-1 text-steel">↗</span>
        </a>
      ) : (
        <Link href={href} className="text-ivory/85 transition-colors hover:text-ivory">
          {children}
        </Link>
      )}
    </li>
  );
}
