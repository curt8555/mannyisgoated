import type { Metadata } from "next";
import ServicePageView from "@/components/ServicePageView";
import { getService } from "@/content/services";
import still from "@/media/pages/graded/offices.jpg";
import photo from "@/media/photos/team.jpg";

const page = getService("offices")!;

export const metadata: Metadata = { title: page.metaTitle, description: page.description };

export default function Page() {
  return (
    <ServicePageView
      page={page}
      image={still}
      floor={0.1967}
      focusX="62%"
      photo={{ src: photo, alt: "Three USA Valet team members in black company polos" }}
    />
  );
}
