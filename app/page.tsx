import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import SelectedWork from "@/components/home/SelectedWork";
import BehindTheScenes from "@/components/home/BehindTheScenes";
import StudioIntro from "@/components/home/StudioIntro";
import ServicesPreview from "@/components/home/ServicesPreview";
import Showreel from "@/components/home/Showreel";
import Approach from "@/components/home/Approach";
import StatsGrid from "@/components/home/StatsGrid";
import ClientsMarquee from "@/components/home/ClientsMarquee";
import GalleryStrip from "@/components/home/GalleryStrip";
import Testimonials from "@/components/home/Testimonials";
import JournalPreview from "@/components/home/JournalPreview";
import InstagramGrid from "@/components/home/InstagramGrid";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: "NOCTIS — Photography & Film Studio" },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.fullName} — ${site.tagline}`,
    description: site.description,
    url: "/",
    siteName: "NOCTIS Studio",
    images: [
      {
        url: "/images/design/hero.jpg",
        width: 1280,
        height: 720,
        alt: "NOCTIS Studio — stories told in available light",
      },
    ],
  },
};

export default function Home() {
  return (
    <div className="bg-ink">
      <Hero />
      <SelectedWork />
      <BehindTheScenes />
      <StudioIntro />
      <ServicesPreview />
      <Showreel />
      <Approach />
      <StatsGrid />
      <ClientsMarquee />
      <GalleryStrip />
      <Testimonials />
      <JournalPreview />
      <InstagramGrid />
    </div>
  );
}
