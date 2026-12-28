# NOCTIS Studio

A premium, cinematic photography and film studio website built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, Lenis and Lucide React.

## What is included

- Home, About, Work, Services, Journal and Contact pages
- Statically generated project pages for all six portfolio slugs
- Statically generated journal articles for all four article slugs
- Responsive navigation, mobile menu, custom cursor and initial loading sequence
- Scroll reveals, parallax imagery, counters, accordion, testimonial carousel and horizontal gallery
- Local optimized images in `public/images/`
- SEO metadata, Open Graph tags, JSON-LD, sitemap and robots.txt
- Semantic landmarks, skip link, keyboard focus styles and reduced-motion handling

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. For a production check:

```bash
npm run build
npm start
```

## Replace placeholder content

All copy and content models live in `data/`:

- `data/site.ts` — identity, navigation, stats and client names
- `data/projects.ts` — projects, slugs, galleries and project quotes
- `data/journal.ts` — articles and slugs
- `data/services.ts` — services and process
- `data/testimonials.ts` — testimonials and gallery images

Replace files under `public/images/` with your own photography, keeping the same paths or updating the corresponding path in `data/`. The current images are original generated placeholders; no images are hotlinked from the reference site.

The showreel section is an animated image preview. To use a real film, replace `components/home/Showreel.tsx` with a `<video>` element pointing to a local file in `public/videos/` (for example `/videos/noctis-showreel.mp4`). Keep a poster image for fast loading.

The contact form intentionally uses a `mailto:` handoff so it works without a backend. For production lead capture, connect its submit handler to your CRM, Formspree, Supabase or another form endpoint.

## Production environment

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your canonical production origin, for example:

```bash
NEXT_PUBLIC_SITE_URL=https://www.yourstudio.com
```

The URL is used by canonical metadata, the sitemap and robots.txt. Update the studio email, phone, address and social URLs in `data/site.ts` before launch.

## GitHub and Vercel

1. Push this repository to GitHub using your normal Git workflow.
2. In Vercel, choose **Add New → Project** and import the GitHub repository.
3. Vercel detects Next.js automatically. Use the default build command `npm run build` and output directory `.next`.
4. Add `NEXT_PUBLIC_SITE_URL` as an Environment Variable with the production domain.
5. Deploy and verify the sitemap at `/sitemap.xml`, robots at `/robots.txt`, and the contact email handoff.

The repository includes `package-lock.json`, so use `npm ci` in CI if you want reproducible installs. No API keys or credentials are required for the current static site.
