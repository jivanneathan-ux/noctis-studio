import { featuredProjects } from "./featured-projects";

export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  location: string;
  client: string;
  services: string[];
  cover: string;
  gallery: string[];
  excerpt: string;
  description: string[];
  quote?: { text: string; author: string };
}

export const projects: Project[] = [
  {
    slug: "ember-hours",
    title: "Ember Hours",
    category: "Editorial Portraits",
    year: "2026",
    location: "Lisbon, Portugal",
    client: "Maison Ardo",
    services: ["Art Direction", "Photography", "Retouching"],
    cover: "/images/design/ember-hours.jpg",
    gallery: [
      "/images/design/ember-hours.jpg",
      "/images/design/velvet-static.jpg",
      "/images/design/salt-shadow.jpg",
    ],
    excerpt:
      "An editorial portrait series about the quiet hour when a room becomes a story.",
    description: [
      "Maison Ardo asked for a series that felt closer to a memory than a campaign. We worked slowly, following gestures and letting the available light make the final edit.",
      "The resulting portraits pair understated styling with deep shadow, giving each frame room to breathe and a sense of its own time.",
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
    services: ["Direction", "Film", "Post-Production"],
    cover: "/images/design/velvet-static.jpg",
    gallery: [
      "/images/design/velvet-static.jpg",
      "/images/design/ember-hours.jpg",
      "/images/design/showreel.jpg",
    ],
    excerpt:
      "A fashion film built from fabric, shadow and the space between two movements.",
    description: [
      "Lune Atelier wanted movement to feel intentional rather than theatrical. We built the film around a single figure, dark fabric and a restrained visual rhythm.",
      "The edit lets each frame hold its breath before moving on, creating a quiet tension that stays with the viewer.",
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
    client: "Independent",
    services: ["Photography", "Direction", "Print"],
    cover: "/images/design/salt-shadow.jpg",
    gallery: [
      "/images/design/salt-shadow.jpg",
      "/images/design/ember-hours.jpg",
      "/images/design/gallery-alley.jpg",
    ],
    excerpt:
      "A portrait series shaped by winter light, salt air and the things left unsaid.",
    description: [
      "Shot over two winter weeks, Salt & Shadow follows people meeting the weather with quiet resistance. The series uses close framing and natural light to keep the gesture at its centre.",
      "The final edit moves between warmth and cold, intimacy and distance, without explaining either.",
    ],
    quote: {
      text: "They gave the silence a place in the frame.",
      author: "Portrait Series, Reykjavík",
    },
  },
  {
    slug: "velvet-hour",
    title: "Velvet Hour",
    category: "Fashion Editorial",
    year: "2025",
    location: "Paris, France",
    client: "Maison Noir",
    services: ["Art Direction", "Photography", "Retouching"],
    cover: "/images/work/velvet-hour.jpg",
    gallery: [
      "/images/work/velvet-hour.jpg",
      "/images/gallery/gallery-2.jpg",
      "/images/work/salt-and-smoke.jpg",
    ],
    excerpt:
      "A study of crimson and shadow — an eveningwear campaign shot entirely under a single source of light.",
    description: [
      "Maison Noir asked for a campaign that felt like dusk feels: brief, warm and impossible to hold. We built the entire set around one hard light and a wall of charcoal, letting the velvet carry the colour while the darkness did the rest.",
      "Every frame was shot on medium format film. The grain became part of the garment — a texture the client now uses across packaging, window displays and a 40-page lookbook printed on uncoated stock.",
      "The series ran across Paris, Milan and Tokyo, and remains the house's most-reproduced campaign to date.",
    ],
    quote: {
      text: "Noctis doesn't photograph garments. They photograph the hour the garment was made for.",
      author: "Creative Director, Maison Noir",
    },
  },
  {
    slug: "monolith",
    title: "Monolith",
    category: "Architecture",
    year: "2025",
    location: "Rotterdam, Netherlands",
    client: "Meridian Group",
    services: ["Photography", "Film", "Post-Production"],
    cover: "/images/work/monolith.jpg",
    gallery: [
      "/images/work/monolith.jpg",
      "/images/gallery/gallery-1.jpg",
      "/images/work/quiet-rooms.jpg",
    ],
    excerpt:
      "Concrete, dusk and geometry — a photographic survey of a tower that refuses to be soft.",
    description: [
      "Meridian's new headquarters was designed to be photographed, and it shows. Our brief was to find the building's quietest moments — the hour when the facade turns from grey to gold and the city falls away.",
      "We shot over nine evenings, always from the same three positions, building a series that reads like a time-lapse in stills. A companion film, cut to a single piano track, premiered at the building's opening.",
      "The work was shortlisted for an architecture photography award and is now the visual identity of the Meridian portfolio.",
    ],
    quote: {
      text: "They made concrete look like it had a pulse.",
      author: "Head of Brand, Meridian Group",
    },
  },
  {
    slug: "amber-static",
    title: "Amber Static",
    category: "Product & Still Life",
    year: "2024",
    location: "Kuala Lumpur, Malaysia",
    client: "Oro & Co",
    services: ["Product Photography", "Motion", "Set Design"],
    cover: "/images/work/amber-static.jpg",
    gallery: [
      "/images/work/amber-static.jpg",
      "/images/gallery/gallery-3.jpg",
      "/images/work/night-drive.jpg",
    ],
    excerpt:
      "A fragrance launch built on smoke, stone and the colour of late afternoon.",
    description: [
      "Oro & Co's flagship scent needed a world, not a backdrop. We built a set of black stone, drifting smoke and a single amber backlight, then photographed the bottle as if it were the only warm thing left in the room.",
      "The stills were paired with a six-second motion loop — smoke curling past the glass — that became the centrepiece of the launch film and every social placement that followed.",
      "Within a month the imagery had been picked up by three design publications without a single press release.",
    ],
    quote: {
      text: "The bottle sold out in eleven days. The photographs are still selling it.",
      author: "Founder, Oro & Co",
    },
  },
  {
    slug: "night-drive",
    title: "Night Drive",
    category: "Automotive",
    year: "2024",
    location: "Stuttgart, Germany",
    client: "Vanta Motors",
    services: ["Photography", "Film", "Direction"],
    cover: "/images/work/night-drive.jpg",
    gallery: [
      "/images/work/night-drive.jpg",
      "/images/work/amber-static.jpg",
      "/images/gallery/gallery-3.jpg",
    ],
    excerpt:
      "A launch film and stills series shot on wet roads after midnight.",
    description: [
      "Vanta wanted the car photographed the way it actually feels at 2 a.m. — wet asphalt, empty roads, headlights doing all the talking. We shot across four nights with a rain rig and a chase car, chasing reflections rather than angles.",
      "The stills and film share one grade: deep blacks, warm highlights, and a patience for negative space that lets the silhouette do the work.",
      "The campaign launched in nine markets and the film has passed twelve million organic views.",
    ],
    quote: {
      text: "Every other studio showed the car. Noctis showed the night.",
      author: "CMO, Vanta Motors",
    },
  },
  {
    slug: "quiet-rooms",
    title: "Quiet Rooms",
    category: "Interior & Hospitality",
    year: "2025",
    location: "Kyoto, Japan",
    client: "Halcyon Hotels",
    services: ["Photography", "Art Direction"],
    cover: "/images/work/quiet-rooms.jpg",
    gallery: [
      "/images/work/quiet-rooms.jpg",
      "/images/work/monolith.jpg",
      "/images/gallery/gallery-1.jpg",
    ],
    excerpt:
      "Twelve rooms, one lamp each — a hospitality series about the pause before arrival.",
    description: [
      "Halcyon asked us to photograph rooms the way guests actually meet them: at the end of a long day, when the lamp is the only warm thing in the space. We lit every room with a single practical source and let the shadows stay.",
      "The resulting series — twelve rooms, twelve lamps — became the hotel group's booking-page identity and a printed portfolio given to every new partner.",
      "It is a useful reminder that luxury is often just restraint, well lit.",
    ],
    quote: {
      text: "Our guests now ask for 'the lamp room' by name.",
      author: "General Manager, Halcyon Kyoto",
    },
  },
  {
    slug: "salt-and-smoke",
    title: "Salt & Smoke",
    category: "Documentary Portrait",
    year: "2023",
    location: "Penang, Malaysia",
    client: "Independent",
    services: ["Documentary", "Portraiture", "Print"],
    cover: "/images/work/salt-and-smoke.jpg",
    gallery: [
      "/images/work/salt-and-smoke.jpg",
      "/images/gallery/gallery-2.jpg",
      "/images/gallery/gallery-1.jpg",
    ],
    excerpt:
      "A documentary portrait series on the last generation of traditional fishermen.",
    description: [
      "Salt & Smoke began as a weekend project and became a three-year documentary. We spent dawns on the jetty and evenings in the smokehouses, photographing the men who still work the old way.",
      "The series was exhibited in Penang and Kuala Lumpur, and a limited print edition funded a scholarship for the fishermen's children.",
      "It remains the work we point to when someone asks why we do this.",
    ],
    quote: {
      text: "They didn't take our pictures. They gave them back to us.",
      author: "Pak Mat, fisherman, Penang",
    },
  },
];

/** All public project routes, with the six Home stories taking precedence. */
export const allProjects: Project[] = [
  ...featuredProjects,
  ...projects.filter(
    (project) => !featuredProjects.some((featured) => featured.slug === project.slug),
  ),
];

export function getProject(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const featuredIndex = featuredProjects.findIndex((p) => p.slug === slug);
  if (featuredIndex >= 0) {
    return featuredProjects[(featuredIndex + 1) % featuredProjects.length];
  }

  const archive = projects.filter(
    (project) => !featuredProjects.some((featured) => featured.slug === project.slug),
  );
  const i = archive.findIndex((p) => p.slug === slug);
  return archive[(i + 1) % archive.length] ?? featuredProjects[0];
}
