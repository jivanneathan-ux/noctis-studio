export interface Service {
  id: string;
  number: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  startingAt: string;
  image: string;
}

export const services: Service[] = [
  {
    id: "photography",
    number: "01",
    title: "Photography",
    short: "Portraits, fashion, lifestyle, editorial, architecture and commercial work, shot with a calm and considered eye.",
    description:
      "Portraits, fashion, lifestyle, editorial, architecture and commercial work, shot with a calm and considered eye. We art-direct, light and shoot in-house.",
    deliverables: ["Portraits", "Fashion", "Lifestyle", "Editorial", "Architecture", "Commercial"],
    startingAt: "Scoped to your project",
    image: "/images/reference/studio/photography.webp",
  },
  {
    id: "film",
    number: "02",
    title: "Film & Motion",
    short: "Brand films, commercials, music videos and documentaries built around movement, sound and feeling.",
    description:
      "Brand films, commercials, music videos and documentaries built around movement, sound and feeling. From the first treatment to the final cut, one studio keeps the idea intact.",
    deliverables: ["Brand Films", "Commercials", "Music Videos", "Documentaries", "Social Cut-downs"],
    startingAt: "Scoped to your project",
    image: "/images/reference/studio/film-motion.webp",
  },
  {
    id: "direction",
    number: "03",
    title: "Creative Direction",
    short: "Concepts, treatments, casting and art direction that give every frame a reason to exist.",
    description:
      "Concepts, treatments, casting and art direction that give every frame a reason to exist. We build the world before the first frame is shot.",
    deliverables: ["Concept Development", "Art Direction", "Visual Storytelling", "Casting", "Production Planning"],
    startingAt: "Scoped to your project",
    image: "/images/reference/studio/production.webp",
  },
  {
    id: "post",
    number: "04",
    title: "Post Production",
    short: "Editing, retouching, colour grading and sound design that bring the whole piece together.",
    description:
      "Editing, retouching, colour grading and sound design that bring the whole piece together. We finish every frame with care and deliver it in the format you need.",
    deliverables: ["Editing", "Retouching", "Colour Grading", "Sound Design", "Delivery & Mastering"],
    startingAt: "Scoped to your project",
    image: "/images/reference/frames/somewhere-between.webp",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Brief",
    heading: "Listen & shape.",
    description: "A short call to understand the story, audience, timing and budget.",
  },
  {
    number: "02",
    title: "Pre-production",
    heading: "Plan every frame.",
    description: "Treatment, moodboards, locations, casting and a shot list everyone agrees on.",
  },
  {
    number: "03",
    title: "Production",
    heading: "Make the work.",
    description: "A small, calm crew on set. We stay flexible so real moments can happen.",
  },
  {
    number: "04",
    title: "Post & Delivery",
    heading: "Finish with care.",
    description: "Edit, colour, retouch and sound, delivered in every format you need.",
  },
];
