import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import { Inter, Space_Grotesk } from "next/font/google";
import "../styles/index.css";
import { Providers } from "./providers";
import type { Metadata } from "next";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

// ✅ Global SEO Metadata
export const metadata: Metadata = {
  title: "Cell AI | Battery Intelligence & Digital Twin for EVs & IoT",
  description:
    "Cell AI powers battery intelligence with SOC/SOH estimation, digital twins, and scalable BMS for EVs, energy storage, and IoT solutions.",
  keywords: [
    "battery intelligence",
    "BMS",
    "SOC estimation",
    "SOH estimation",
    "digital twin",
    "EV battery management",
    "IoT battery monitoring",
    "energy storage",
  ],
  openGraph: {
    title: "Cell AI | Battery Intelligence & Digital Twin Solutions",
    description:
      "Revolutionizing EV and IoT batteries with SOC/SOH estimation, digital twins, and model-based BMS.",
    url: "https://www.cellai.in",
    siteName: "Cell AI",
    images: [
      {
        url: "https://www.cellai.in/images/logo/cellAi.svg",
        width: 800,
        height: 800,
        alt: "Cell AI Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cell AI | Battery Intelligence & Digital Twin Solutions",
    description:
      "Scalable BMS, SOC/SOH estimation, and digital twin technologies for EVs and IoT.",
    images: ["https://www.cellai.in/images/logo/cellAi.svg"],
  },
  icons: {
    icon: "/images/logo/cellAi.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <body
        className={`${inter.variable} ${grotesk.variable} bg-white font-sans text-ink antialiased`}
      >
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
