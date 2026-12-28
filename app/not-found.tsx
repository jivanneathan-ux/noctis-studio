import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center px-5 py-32 md:px-10">
      <div className="mx-auto max-w-[1600px] text-center">
        <p className="text-[11px] uppercase tracking-[0.35em] text-bronze">404 / Lost in the dark</p>
        <h1 className="font-serif-display mt-6 text-6xl font-light text-bone md:text-8xl">Nothing here.</h1>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-ash">
          The page you are looking for may have moved, or perhaps it was never developed.
        </p>
        <Link href="/" className="group mt-10 inline-flex items-center gap-3 border border-bone/30 px-7 py-4 text-[11px] uppercase tracking-[0.25em] text-bone transition-colors hover:border-bronze hover:text-bronze">
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" /> Back to the studio
        </Link>
      </div>
    </section>
  );
}
