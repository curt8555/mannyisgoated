import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Services from "@/components/home/Services";
import Paperless from "@/components/home/Paperless";
import Experience from "@/components/home/Experience";
import About from "@/components/home/About";
import Gallery from "@/components/home/Gallery";
import Areas from "@/components/home/Areas";
import QuoteSection from "@/components/QuoteSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <Paperless />
      <Experience />
      <About />
      <Gallery />
      <Areas />
      <QuoteSection />
    </>
  );
}
