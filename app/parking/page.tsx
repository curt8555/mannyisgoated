import type { Metadata } from "next";
import ServicePageView from "@/components/ServicePageView";
import { getService } from "@/content/services";
import still from "@/media/pages/graded/parking.jpg";
import photo from "@/media/photos/parking-control.jpg";

const page = getService("parking")!;

export const metadata: Metadata = { title: page.metaTitle, description: page.description };

export default function Page() {
  return (
    <ServicePageView
      page={page}
      image={still}
      floor={0.152}
      anchor="left"
      focusX="68%"
      photo={{ src: photo, alt: "A USA Valet parking attendant in a safety vest directing traffic with batons at an outdoor event" }}
    />
  );
}
