export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  author: string;
  cover: string;
  content: string[];
}

export const articles: Article[] = [
  {
    slug: "the-weight-of-shadow",
    title: "The Weight of Shadow",
    excerpt:
      "Why the darkest parts of a frame often say the most, and how we learned to stop filling them.",
    date: "November 28, 2026",
    readTime: "6 min read",
    tags: ["Essay"],
    author: "NOCTIS Studio",
    cover: "/images/reference/journal/weight-of-shadow.webp",
    content: [
      "For years we lit everything. Every corner had detail, every face was clean. The pictures were correct and completely forgettable.",
      "Shadow gives the viewer somewhere to put their own story. When we stopped lighting the whole room, people started leaning in.",
      "Before we add a light, we ask what it will hide. If the answer is nothing, we leave it off.",
    ],
  },
  {
    slug: "chasing-blue-hour",
    title: "Chasing Blue Hour",
    excerpt:
      "Twenty minutes of perfect light, and everything we do to be ready for them.",
    date: "October 14, 2026",
    readTime: "4 min read",
    tags: ["Study"],
    author: "NOCTIS Studio",
    cover: "/images/reference/journal/chasing-blue-hour.webp",
    content: [
      "Blue hour is short and it never waits. Most of the work happens before it starts.",
      "We check the horizon line, the weather and the street lights a day ahead. The aim is to arrive with nothing left to decide.",
      "When the sky turns black we pack up. Chasing the last of the light rarely makes a better picture.",
    ],
  },
  {
    slug: "notes-from-reykjav-k",
    title: "Notes from Reykjavík",
    excerpt:
      "Two weeks in a winter harbour, making portraits for Salt & Shadow.",
    date: "September 2, 2026",
    readTime: "5 min read",
    tags: ["Field Notes"],
    author: "NOCTIS Studio",
    cover: "/images/reference/journal/notes-reykjavik.webp",
    content: [
      "The light in Reykjavík in January lasts about four hours. It is low, blue and very forgiving.",
      "Most mornings were spent in the harbour café. By the second week, people were asking when we would take their picture.",
      "One camera, two lenses and a small reflector. Travelling light kept us quick and kept the mood quiet.",
    ],
  },
  {
    slug: "why-we-still-shoot-film",
    title: "Why We Still Shoot Film",
    excerpt: "Thirty-six frames, no screen and a slower way of seeing.",
    date: "July 19, 2026",
    readTime: "7 min read",
    tags: ["Process"],
    author: "NOCTIS Studio",
    cover: "/images/journal/journal-2.jpg",
    content: [
      "Digital is our everyday tool. Film is how we reset.",
      "With thirty-six exposures you stop spraying and start choosing. That habit follows us back to digital.",
      "We scan, grade lightly and leave the grain alone. It is part of the picture, not a flaw to fix.",
    ],
  },
  {
    slug: "the-case-for-darkness",
    title: "The Case for Darkness",
    excerpt:
      "Why the most memorable images of the last decade share one thing: they are brave enough to leave most of the frame empty.",
    date: "Dec 12, 2025",
    readTime: "6 min read",
    tags: ["Craft", "Lighting"],
    author: "Jivan Nathan",
    cover: "/images/journal/journal-1.jpg",
    content: [
      "Every few years someone declares that dark photography is a trend, and every few years the best work proves them wrong. Darkness is not a style. It is a decision — a decision about what to leave out, and a promise that what remains will be worth the looking.",
      "When we light a set, we start with nothing. One source, one direction, one reason. The discipline is not in adding light but in refusing to. A single hard source gives you shadow with edges, highlights with intent, and a photograph that cannot be mistaken for a stock image.",
      "The practical consequence is that dark images age well. Bright, busy frames date with the trends that made them. A photograph built on shadow and restraint still looks considered in ten years, because it was never trying to be current — it was trying to be true.",
      "If you take one thing from this: before you add another light, ask what the darkness is doing for you. If the answer is nothing, you don't have a lighting problem. You have a composition problem.",
    ],
  },
  {
    slug: "shooting-on-film-in-2026",
    title: "Shooting on Film in 2026",
    excerpt:
      "We shoot digital, film and everything between. Here is an honest account of where film still earns its keep — and where it doesn't.",
    date: "Nov 28, 2025",
    readTime: "8 min read",
    tags: ["Process", "Gear"],
    author: "Jivan Nathan",
    cover: "/images/journal/journal-2.jpg",
    content: [
      "The film-versus-digital debate is mostly theatre. The real question is what each medium does to the way you work, and whether that change makes the photograph better.",
      "Film slows you down in ways that matter. Thirty-six frames is a budget, not a suggestion. You compose before you raise the camera, you commit to a light before you commit to a frame, and the edit happens in your head before it happens on a screen. That discipline survives the switch back to digital — which is precisely why we keep shooting film.",
      "Where film genuinely earns its keep: skin tones under mixed light, highlight roll-off in practicals, and the grain that gives a still image a sense of time. Where it doesn't: anything that needs instant client approval, high ISO night work, or a turnaround measured in hours.",
      "Our rule is simple. If the photograph needs to feel like it happened, we reach for film. If it needs to feel like it was designed, digital gives us the control. The medium serves the image, never the other way around.",
    ],
  },
  {
    slug: "directing-without-directing",
    title: "Directing Without Directing",
    excerpt:
      "Notes on getting honest performances from people who have never been in front of a camera — and from those who have.",
    date: "Nov 02, 2025",
    readTime: "5 min read",
    tags: ["Direction", "People"],
    author: "Jivan Nathan",
    cover: "/images/journal/journal-3.jpg",
    content: [
      "The best direction on a set is often invisible. The moment a subject starts performing for the camera, you lose the thing you actually wanted — the unguarded second between instructions.",
      "Our approach is to give people a task, not a pose. Ask a chef to finish a plate. Ask a founder to walk through the building they built. Ask a fisherman to mend a net. The hands know what to do, and the face follows.",
      "With professional models the work is different: less instruction, more editing. We shoot in short bursts and talk between them, never during. The frame you want is almost always the one just after the subject thinks the take is over.",
      "Directing, at its best, is the art of creating conditions and then getting out of the way. The camera does the rest.",
    ],
  },
  {
    slug: "the-quiet-power-of-negative-space",
    title: "The Quiet Power of Negative Space",
    excerpt:
      "Empty space is not the absence of design. It is the design. A short essay on restraint, and how to use it.",
    date: "Oct 14, 2025",
    readTime: "4 min read",
    tags: ["Composition", "Craft"],
    author: "Jivan Nathan",
    cover: "/images/journal/journal-4.jpg",
    content: [
      "Look at the images you remember. Not the busy ones — the ones with room to breathe. A single figure in a large frame. A product floating in black. A building reduced to one plane of light. Negative space is what makes them unforgettable.",
      "Negative space does three jobs at once. It directs the eye to the subject. It gives the image a mood. And it leaves room for the viewer's own story to enter the frame. A photograph with no empty space tells you everything and lets you feel nothing.",
      "In practice, restraint is harder than decoration. It means saying no to the second prop, the third light, the background detail that explains too much. The edit is where negative space is really made — usually by removing something.",
      "Try it on your next shoot: frame tighter than feels safe, then step back and remove one element. The image will get quieter, and strangely, louder.",
    ],
  },
];

export const articleAliases: Record<string, string> = {
  "notes-from-reykjavik": "notes-from-reykjav-k",
};

export function getArticle(slug: string): Article | undefined {
  const canonicalSlug = articleAliases[slug] ?? slug;
  return articles.find((a) => a.slug === canonicalSlug);
}

export function getArticleStaticParams() {
  return [
    ...articles.map((article) => ({ slug: article.slug })),
    ...Object.keys(articleAliases).map((slug) => ({ slug })),
  ];
}
