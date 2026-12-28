import Hero from "@/components/home/Hero";
import SelectedWork from "@/components/home/SelectedWork";
import StudioIntro from "@/components/home/StudioIntro";
import ServicesPreview from "@/components/home/ServicesPreview";
import Showreel from "@/components/home/Showreel";
import Approach from "@/components/home/Approach";
import Stats from "@/components/home/Stats";
import Clients from "@/components/home/Clients";
import Testimonials from "@/components/home/Testimonials";
import RecentGallery from "@/components/home/RecentGallery";
import JournalPreview from "@/components/home/JournalPreview";
import InstagramGrid from "@/components/home/InstagramGrid";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <StudioIntro />
      <ServicesPreview />
      <Showreel />
      <Approach />
      <Stats />
      <Clients />
      <Testimonials />
      <RecentGallery />
      <JournalPreview />
      <InstagramGrid />
    </>
  );
}
