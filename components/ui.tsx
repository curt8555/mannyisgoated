import Link from "next/link";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
      <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/** Splits a headline into masked lines for the "lines" reveal. Pass lines explicitly. */
export function Lines({ lines, as: Tag = "h2", className = "", id }: { lines: React.ReactNode[]; as?: "h1" | "h2" | "h3" | "p"; className?: string; id?: string }) {
  return (
    <Tag id={id} className={className} data-reveal="lines">
      {lines.map((l, i) => (
        <span key={i} className="rl block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

/** Small index marker used to number sections: "02 — Services" */
export function Index({ n, children, className = "" }: { n: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-4 ${className}`} data-reveal>
      <span className="numeral text-silver">{n}</span>
      <span className="h-px w-10 bg-current opacity-30" />
      <span className="label">{children}</span>
    </p>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] ${className}`}>
      <span className="link-line">{children}</span>
      <Arrow className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
    </Link>
  );
}

/** Interior page opener: big editorial title over a cinematic image or on plain midnight. */
export function PageHead({
  kicker,
  title,
  intro,
  children,
}: {
  kicker: string;
  title: React.ReactNode[];
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-midnight pt-36 pb-16 lg:pt-48 lg:pb-24">
      <div className="wrap">
        <p className="label text-silver enter" style={{ animationDelay: "0.1s" }}>
          {kicker}
        </p>
        <h1 className="display-xl mt-8 max-w-[14ch]">
          {title.map((t, i) => (
            <span key={i} className="line-mask">
              <span style={{ animationDelay: `${0.15 + i * 0.1}s` }}>{t}</span>
            </span>
          ))}
        </h1>
        {intro && (
          <p className="lede mt-10 max-w-2xl text-ivory/75 enter" style={{ animationDelay: "0.55s" }}>
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
