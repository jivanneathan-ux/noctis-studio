export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "They understood the story before we could put it into words. The final film felt effortless, honest and completely ours.",
    name: "Inês Duarte",
    role: "Creative Director",
    company: "Maison Ardo",
    image: "/images/reference/testimonials/ines-duarte.webp",
  },
  {
    quote:
      "Calm on set, precise in the edit. NOCTIS gave our campaign a mood we had been chasing for two seasons.",
    name: "Kenji Mori",
    role: "Brand Lead",
    company: "Kōgen Audio",
    image: "/images/reference/testimonials/kenji-mori.webp",
  },
  {
    quote:
      "The portraits feel like memories rather than photographs. Our guests still ask who made them.",
    name: "Salma Benali",
    role: "Owner",
    company: "Riad Selma",
    image: "/images/reference/testimonials/salma-benali.webp",
  },
];

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  title: string;
  category: string;
}

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/reference/frames/quiet-hours.webp",
    alt: "Veiled portrait in low light",
    caption: "Quiet Hours",
    title: "Quiet Hours",
    category: "Portrait / Editorial",
  },
  {
    src: "/images/reference/frames/the-new-form.webp",
    alt: "Red fabric moving in dramatic light",
    caption: "The New Form",
    title: "The New Form",
    category: "Fashion / Portrait",
  },
  {
    src: "/images/reference/frames/somewhere-between.webp",
    alt: "A wet alley illuminated by warm lanterns",
    caption: "Somewhere Between",
    title: "Somewhere Between",
    category: "Travel / Documentary",
  },
  {
    src: "/images/reference/frames/after-midnight.webp",
    alt: "A city street at night beneath headlights",
    caption: "After Midnight",
    title: "After Midnight",
    category: "Culture / Lifestyle",
  },
  {
    src: "/images/reference/frames/in-motion.webp",
    alt: "Red fabric moving through darkness",
    caption: "In Motion",
    title: "In Motion",
    category: "Fashion / Campaign",
  },
  {
    src: "/images/reference/frames/concrete-light.webp",
    alt: "Monumental concrete architecture against a dark sky",
    caption: "Concrete Light",
    title: "Concrete Light",
    category: "Architecture / Editorial",
  },
];
