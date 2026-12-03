import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import "./globals.css";

const playfair = localFont({ src: "./fonts/playfair-display-700-latin.woff2", weight: "700", variable: "--font-playfair", display: "swap" });
const inter = localFont({ src: "./fonts/inter-latin.woff2", weight: "400 600", variable: "--font-inter", display: "swap" });
const mono = localFont({ src: "./fonts/jetbrains-mono-400-latin.woff2", weight: "400", variable: "--font-jetbrains", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.usavaletparking.com"),
  title: { default: "USA Valet Parking | Valet and parking operations in Northern California", template: "%s | USA Valet Parking" },
  description: "Valet and parking operations for hotels, restaurants, hospitals, office buildings and events across Northern California. Our own employees, since 2003.",
  openGraph: { siteName: "USA Valet Parking", type: "website", images: ["/media/hero/hero-final.jpg"] },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "light dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
