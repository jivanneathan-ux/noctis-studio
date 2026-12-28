export interface Service {
  id: string;
  number: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  startingAt: string;
}

export const services: Service[] = [
  {
    id: "photography",
    number: "01",
    title: "Photography",
    short: "Editorial, campaign and product photography with a cinematic eye.",
    description:
      "Campaigns, editorials and product stories photographed on digital and film. We art-direct, light and shoot in-house, so the image you approve is the image we made — no hand-offs, no dilution.",
    deliverables: [
      "Campaign & lookbook photography",
      "Product & still-life photography",
      "Editorial & portraiture",
      "Retouching & colour grading",
      "Licensing & usage rights",
    ],
    startingAt: "From RM 8,500 / day",
  },
  {
    id: "film",
    number: "02",
    title: "Film & Motion",
    short: "Brand films, commercials and motion stills that move people.",
    description:
      "From six-second loops to full brand films, our motion work shares the same discipline as our stills: one idea, one light, no filler. Directed, shot and finished by the studio.",
    deliverables: [
      "Brand films & commercials",
      "Social motion & loops",
      "Product films",
      "Documentary & short-form",
      "Colour grading & sound design",
    ],
    startingAt: "From RM 18,000 / project",
  },
  {
    id: "direction",
    number: "03",
    title: "Art Direction",
    short: "Visual worlds built before the first frame is shot.",
    description:
      "Concept, casting, set design and styling — the invisible half of every great image. We build the world first, then photograph it, so every frame feels inevitable.",
    deliverables: [
      "Creative concept & mood films",
      "Casting & styling direction",
      "Set design & production design",
      "Visual identity for campaigns",
      "On-set creative direction",
    ],
    startingAt: "From RM 6,000 / project",
  },
  {
    id: "post",
    number: "04",
    title: "Post-Production",
    short: "Retouching, grading and finishing with a filmic hand.",
    description:
      "Colour grading, retouching and finishing that protect the photograph's intent. We grade in-house on calibrated screens, and we never ship an image we wouldn't sign.",
    deliverables: [
      "Colour grading (stills & film)",
      "High-end retouching",
      "Compositing & set extension",
      "Print & large-format preparation",
      "Archiving & delivery systems",
    ],
    startingAt: "From RM 3,500 / project",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Listen",
    description:
      "We start with your brief and your business, not our portfolio. Every project begins with a conversation about what the image needs to do — and what it must never do.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Concept, references, casting and light. We build the world on paper first — mood films, test shots, a shot list with intent — so the shoot day is execution, not improvisation.",
  },
  {
    number: "03",
    title: "Create",
    description:
      "On set, we shoot with restraint: one idea, one light, no filler. You see the work as it happens, and we adjust together — calmly, without theatre.",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "Grading, retouching and finishing in-house. Two structured review rounds, then delivery in every format you need — print, web, motion and archive.",
  },
];
