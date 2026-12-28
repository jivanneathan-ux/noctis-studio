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

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
