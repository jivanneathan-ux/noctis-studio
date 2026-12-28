export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "They understood the story before we could put it into words. The final film felt effortless, honest and completely ours.",
    name: "Inês Duarte",
    role: "Creative Director",
    company: "Lune Atelier",
  },
  {
    quote:
      "Noctis rebuilt how our brand looks. The campaign they shot outperformed everything we had made before — and it still looks like us, only more so.",
    name: "Elena Marchetti",
    role: "Creative Director",
    company: "Maison Noir",
  },
  {
    quote:
      "Calm, precise and quietly obsessive about the details everyone else misses. Working with them felt like adding a very good eye to our team.",
    name: "Daniel Okafor",
    role: "Head of Brand",
    company: "Meridian Group",
  },
  {
    quote:
      "They didn't just deliver photographs. They delivered a world our customers want to live in. The launch sold out in eleven days.",
    name: "Sarah Lim",
    role: "Founder",
    company: "Oro & Co",
  },
];

export const galleryImages = [
  { src: "/images/gallery/gallery-1.jpg", alt: "Misty mountain valley at dawn", caption: "Dawn, Genting Highlands" },
  { src: "/images/gallery/gallery-2.jpg", alt: "Editorial portrait in tailored suit", caption: "Portrait study N°4" },
  { src: "/images/gallery/gallery-3.jpg", alt: "Monumental concrete architecture at dusk", caption: "Monolith, Rotterdam" },
  { src: "/images/work/velvet-hour.jpg", alt: "Fashion editorial in crimson velvet", caption: "Velvet Hour, Paris" },
  { src: "/images/work/night-drive.jpg", alt: "Sports car on wet road at night", caption: "Night Drive, Stuttgart" },
  { src: "/images/work/salt-and-smoke.jpg", alt: "Documentary portrait in sea fog", caption: "Salt & Smoke, Penang" },
];
