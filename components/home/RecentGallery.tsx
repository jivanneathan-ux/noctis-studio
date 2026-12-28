import HorizontalGallery from "@/components/ui/HorizontalGallery";
import { galleryImages } from "@/data/testimonials";

export default function RecentGallery() {
  return (
    <section aria-label="Recent photography gallery" className="overflow-hidden">
      <HorizontalGallery items={galleryImages} title="Recent photography" />
    </section>
  );
}
