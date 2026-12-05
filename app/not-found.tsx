import Link from "next/link";
import { Arrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-end bg-midnight pb-24 pt-40">
      <div className="wrap">
        <p className="numeral text-silver">404</p>
        <h1 className="display-xl mt-6 max-w-[12ch]">
          Wrong turn. <em className="text-silver">Let us bring you round.</em>
        </h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Back to Home <Arrow />
          </Link>
          <Link href="/quote" className="btn btn-ghost">
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
