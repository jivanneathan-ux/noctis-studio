import Reveal from "./Reveal";

interface SectionHeadingProps {
  label: string;
  title: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`${
        align === "center" ? "text-center" : "text-left"
      } ${className}`}
    >
      <Reveal>
        <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.35em] text-bronze">
          <span className="inline-block h-px w-8 bg-bronze/60" aria-hidden />
          {label}
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-serif-display mt-5 text-4xl font-light leading-[1.05] tracking-tight text-bone md:text-5xl lg:text-6xl">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
