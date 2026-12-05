import type { Metadata } from "next";
import QuoteSection from "@/components/QuoteSection";

export const metadata: Metadata = {
  title: "Request a Valet Parking Quote",
  description: "Request a quote for event valet, wedding valet, ongoing hotel and restaurant valet or event parking management in Sacramento, Napa and the Peninsula.",
  alternates: { canonical: "/quote" },
};

export default function QuotePage() {
  return <QuoteSection headingLevel="h1" className="pt-16 lg:pt-24" />;
}
