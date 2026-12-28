import type { Project } from "./projects";

/**
 * The six stories featured on the Home page and in the reference portfolio.
 * The original archive remains in data/projects.ts so existing detail URLs keep working.
 */
export const featuredProjects: Project[] = [
  {
    slug: "ember-hours",
    title: "Ember Hours",
    category: "Editorial Portraits",
    year: "2026",
    location: "Lisbon, Portugal",
    client: "Maison Ardo",
    services: ["Photography", "Art Direction", "Retouching"],
    cover: "/images/reference/projects/ember-hours.webp",
    gallery: [
      "/images/reference/projects/ember-hours.webp",
      "/images/reference/frames/quiet-hours.webp",
      "/images/reference/projects/salt-shadow.webp",
    ],
    excerpt:
      "A portrait series made in the last warm hour of the day, when rooms glow amber and people forget the camera is there.",
    description: [
      "Maison Ardo wanted portraits that felt lived in rather than posed. We spent three evenings in a borrowed apartment in Alfama, waiting for the light to fall low across the floor.",
      "Every frame was lit by a single practical lamp and whatever the street gave us. We graded warm and kept the shadows heavy so the faces could carry the story.",
    ],
    quote: {
      text: "They understood the story before we could put it into words.",
      author: "Creative Director, Maison Ardo",
    },
  },
  {
    slug: "velvet-static",
    title: "Velvet Static",
    category: "Fashion Film",
    year: "2026",
    location: "Paris, France",
    client: "Lune Atelier",
    services: ["Film", "Creative Direction", "Color"],
    cover: "/images/reference/projects/velvet-static.webp",
    gallery: [
      "/images/reference/projects/velvet-static.webp",
      "/images/reference/frames/in-motion.webp",
      "/images/reference/projects/ember-hours.webp",
    ],
    excerpt:
      "A ninety-second fashion film about movement, texture and the hum of the city after midnight.",
    description: [
      "We cast dancers instead of models and let the clothes react to real motion. The camera stayed handheld and close, breathing with the performers.",
      "Sodium streetlight and cool shop windows gave us two palettes to play against each other. The final grade leans into that tension.",
    ],
    quote: {
      text: "The final film felt effortless, honest and completely ours.",
      author: "Creative Director, Lune Atelier",
    },
  },
  {
    slug: "salt-shadow",
    title: "Salt & Shadow",
    category: "Portrait Series",
    year: "2025",
    location: "Reykjavík, Iceland",
    client: "Personal Project",
    services: ["Photography", "Printing"],
    cover: "/images/reference/projects/salt-shadow.webp",
    gallery: [
      "/images/reference/projects/salt-shadow.webp",
      "/images/reference/frames/the-new-form.webp",
      "/images/reference/projects/afterglow.webp",
    ],
    excerpt:
      "Portraits of fishermen and their families, made in the long blue light of an Icelandic winter.",
    description: [
      "We spent two weeks in the harbour before taking a single portrait. Trust came first, then the pictures.",
      "The series was printed on matte fibre paper and shown in a small harbour gallery, close to where it was made.",
    ],
    quote: {
      text: "The portraits feel like memories rather than photographs.",
      author: "Owner, Riad Selma",
    },
  },
  {
    slug: "last-train-north",
    title: "Last Train North",
    category: "Documentary",
    year: "2025",
    location: "Oslo, Norway",
    client: "Nordlys Rail",
    services: ["Film", "Photography", "Sound"],
    cover: "/images/reference/projects/last-train-north.webp",
    gallery: [
      "/images/reference/projects/last-train-north.webp",
      "/images/reference/frames/after-midnight.webp",
      "/images/reference/frames/somewhere-between.webp",
    ],
    excerpt:
      "A short documentary following the night crew who keep the northern line running through the dark months.",
    description: [
      "We rode with the crew for six night shifts, filming between stations and at the edges of the timetable.",
      "Sound carried as much of the story as picture. Wind, rails and quiet conversations shape the edit.",
    ],
  },
  {
    slug: "quiet-machines",
    title: "Quiet Machines",
    category: "Commercial Campaign",
    year: "2025",
    location: "Tokyo, Japan",
    client: "Kōgen Audio",
    services: ["Photography", "Film", "Set Design"],
    cover: "/images/reference/projects/quiet-machines.webp",
    gallery: [
      "/images/reference/projects/quiet-machines.webp",
      "/images/reference/studio/production.webp",
      "/images/reference/frames/in-motion.webp",
    ],
    excerpt:
      "A commercial campaign built around stillness, negative space and precise light.",
    description: [
      "Each subject sat alone in a large dark room, shaped by one hard light and a slow haze. Nothing else competed for attention.",
      "We filmed every setup as well as photographing it, giving the brand loops for social and stills for print from a single day.",
    ],
    quote: {
      text: "Calm on set, precise in the edit. NOCTIS gave our campaign a mood we had been chasing for two seasons.",
      author: "Brand Lead, Kōgen Audio",
    },
  },
  {
    slug: "afterglow",
    title: "Afterglow",
    category: "Lifestyle",
    year: "2024",
    location: "Marrakech, Morocco",
    client: "Riad Selma",
    services: ["Photography", "Art Direction"],
    cover: "/images/reference/projects/afterglow.webp",
    gallery: [
      "/images/reference/projects/afterglow.webp",
      "/images/reference/frames/concrete-light.webp",
      "/images/reference/projects/salt-shadow.webp",
    ],
    excerpt:
      "A lifestyle story for a boutique hotel, shot from late afternoon until the last lantern went out.",
    description: [
      "We planned every location around where the light would fall at each hour, moving through courtyards, rooftops and corridors.",
      "Friends of the hotel stood in for models, which kept the pictures relaxed and honest.",
    ],
  },
];
