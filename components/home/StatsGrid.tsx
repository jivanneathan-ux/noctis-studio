import { site } from "@/data/site";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden border border-line bg-line lg:grid-cols-4">
      {site.stats.map((stat, index) => (
        <Reveal key={stat.label} delay={index * 0.08} className="h-full">
          <div className="h-full bg-ink px-5 py-10 md:px-8 md:py-14">
            <p className="font-serif-display text-5xl font-light text-bone md:text-7xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-ash">{stat.label}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
