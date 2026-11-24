import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Analytics from "@/components/Home/Analytics";
import AiBms from "@/components/Home/AiBms";
import CaseStudies from "@/components/Home/CaseStudies";
import DigitalTwin from "@/components/Home/DigitalTwin";
import IotAws from "@/components/Home/IotAws";
import MobileApps from "@/components/Home/MobileApps";
import ProcessDelivery from "@/components/Home/ProcessDelivery";
import Solutions from "@/components/Home/Solutions";
import TechMarquee from "@/components/Home/TechMarquee";
import WhyCellai from "@/components/Home/WhyCellai";
import Partners from "@/components/Video";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cell AI | Battery Intelligence & Digital Twin for EVs & IoT",
  description:
    "Cell AI revolutionizes EV and IoT batteries with advanced SOC/SOH estimation, digital twins, and scalable BMS for energy storage.",
  keywords: [
    "battery intelligence",
    "BMS software",
    "digital twin battery",
    "SOC estimation",
    "SOH estimation",
    "EV battery monitoring",
    "IoT energy storage",
    "battery lifetime prediction",
  ],
  openGraph: {
    title: "Cell AI | Battery Intelligence for EVs & IoT",
    description:
      "Next-gen battery intelligence — SOC/SOH estimation, model-based BMS, and digital twins for EVs and IoT.",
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
    site: "@your_handle", // if you have Twitter
    title: "Cell AI | Battery Intelligence & Digital Twin",
    description:
      "Scalable BMS, SOC/SOH estimation, and battery digital twins for EVs, IoT, and energy storage.",
    images: ["https://www.cellai.in/images/logo/cellAi.svg"],
  },
  icons: {
    icon: "/images/logo/cellAi.svg",
  },
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <TechMarquee />
      <Solutions />
      <Features />
      <AiBms />
      <DigitalTwin />
      <Analytics />
      <MobileApps />
      <IotAws />
      <ProcessDelivery />
      <CaseStudies />
      <WhyCellai />
      <Partners />
      <Contact />
    </>
  );
}
