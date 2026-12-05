import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How USA Valet Parking collects, uses and protects information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

// NOTE: plain-language policy describing how this site actually works. Have it reviewed by counsel before launch.
export default function PrivacyPage() {
  return (
    <section className="bg-ivory pb-24 pt-36 text-midnight lg:pt-48">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label text-steel">Legal</p>
          <h1 className="display-lg mt-6">Privacy Policy</h1>
          <p className="mt-6 text-sm text-steel">Last updated December 5, 2026</p>
        </div>
        <div className="max-w-2xl space-y-10 text-[1.0625rem] leading-relaxed text-charcoal lg:col-span-7 lg:col-start-6 [&_h2]:display-sm [&_h2]:text-midnight [&_h2]:mb-3">
          <div>
            <h2>Who we are</h2>
            <p>
              This website is operated by {site.legalName}, {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}. You can reach
              us at <a href={site.phone.href} className="link-line">{site.phone.display}</a>.
            </p>
          </div>
          <div>
            <h2>What we collect</h2>
            <p>
              We collect the information you choose to give us when you request a quote or contact us: typically your name, company, email address, phone number
              and details about your venue or event. We do not ask for payment information on this website.
            </p>
          </div>
          <div>
            <h2>How we use it</h2>
            <p>
              We use your information only to respond to your request, prepare a quote, and provide and administer the services you engage us for. We do not sell
              your personal information.
            </p>
          </div>
          <div>
            <h2>Service providers</h2>
            <p>
              Some forms on this site (receipts, parking tickets, messages and job applications) are hosted by JotForm, which processes the information you submit on
              our behalf. Quote requests submitted on this site are delivered to our team through an email or form-processing provider. These providers handle
              your information under their own security and privacy terms.
            </p>
          </div>
          <div>
            <h2>Cookies and analytics</h2>
            <p>This website does not use advertising cookies. Basic server logs may record technical information such as your IP address to keep the site secure and prevent abuse.</p>
          </div>
          <div>
            <h2>Your choices</h2>
            <p>
              You may ask us to access, correct or delete the personal information you have submitted. California residents may have additional rights under the
              California Consumer Privacy Act. To make a request, call us at <a href={site.phone.href} className="link-line">{site.phone.display}</a>.
            </p>
          </div>
          <div>
            <h2>Changes</h2>
            <p>We may update this policy from time to time. The date above shows when it last changed.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
