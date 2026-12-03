import Link from "next/link";
import { Badge, Wordmark } from "@/components/Logo";
import { PhoneIcon } from "@/components/icons";
import Menu from "@/components/Menu";
import { PHONE, PHONE_HREF } from "@/content/site";

export type Cta = { href: string; label: string; short?: string };

/** Top-of-page chrome on every page: the flag hairline, the logo, the menu, the phone and one red action. */
export default function Nav({ cta }: { cta: Cta }) {
  return (
    <>
      <div className="flag" aria-hidden="true"><i /><i /><i /></div>
      <header className="nav">
        <Link className="brand" href="/" aria-label="USA Valet Parking, home">
          <Badge className="badge" />
          <Wordmark className="word" />
        </Link>
        <div className="navr">
          <Menu cta={cta} />
          <a className="tel" href={PHONE_HREF} aria-label={`Call ${PHONE}`}>
            <PhoneIcon />
            <span>{PHONE}</span>
          </a>
          <a className="pill" href={cta.href} aria-label={cta.short ? cta.label : undefined}>
            {cta.short ? <><span className="cta-long" aria-hidden="true">{cta.label}</span><span className="cta-short" aria-hidden="true">{cta.short}</span></> : cta.label}
          </a>
        </div>
      </header>
    </>
  );
}
