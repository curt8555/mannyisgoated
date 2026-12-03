import type { Metadata } from "next";
import ServicePageView from "@/components/ServicePageView";
import { getService } from "@/content/services";
import still from "@/media/pages/graded/hospitals.jpg";
import photo from "@/media/photos/team.jpg";

const page = getService("hospitals")!;

export const metadata: Metadata = { title: page.metaTitle, description: page.description };

export default function Page() {
  return (
    <ServicePageView
      page={page}
      image={still}
      floor={0.1553}
      focusX="66%"
      photo={{ src: photo, alt: "Three USA Valet team members in black company polos" }}
    />
  );
}
