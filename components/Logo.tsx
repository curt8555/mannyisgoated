/** The company's own logo (traced from usavaletparking.com/assets/logo.jpg), unaltered. */
export default function Logo({ className = "", wordmark = true }: { className?: string; wordmark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/usa-valet-mark.svg" alt="" width={440} height={418} className="h-full w-auto" />
      {wordmark && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/usa-valet-wordmark.svg" alt="" width={774} height={109} className="h-[38%] w-auto" />
      )}
      <span className="sr-only">USA Valet Parking</span>
    </span>
  );
}
