import type { Metadata } from "next";
import ServicePageView from "@/components/ServicePageView";
import { getService } from "@/content/services";
import still from "@/media/pages/graded/restaurants.jpg";
import photo from "@/media/photos/doors.jpg";

const page = getService("restaurants")!;

export const metadata: Metadata = { title: page.metaTitle, description: page.description };

export default function Page() {
  return (
    <ServicePageView
      page={page}
      image={still}
      floor={0.1539}
      focusX="70%"
      photo={{ src: photo, alt: "USA Valet attendants opening car doors outside a restaurant" }}
    />
  );
}
