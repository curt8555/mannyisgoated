import type { Metadata } from "next";
import ServicePageView from "@/components/ServicePageView";
import { getService } from "@/content/services";
import still from "@/media/pages/graded/hotels.jpg";
import photo from "@/media/photos/valet.jpg";

const page = getService("hotels")!;

export const metadata: Metadata = { title: page.metaTitle, description: page.description };

export default function Page() {
  return (
    <ServicePageView
      page={page}
      image={still}
      floor={0.1553}
      focusX="70%"
      photo={{ src: photo, alt: "A USA Valet attendant in the black company polo working a line of arriving cars" }}
    />
  );
}
