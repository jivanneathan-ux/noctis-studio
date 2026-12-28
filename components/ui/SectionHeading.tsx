import Reveal from "./Reveal";
import { SectionLabel } from "./Editorial";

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
        <SectionLabel label={label} center={align === "center"} />
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-serif-display mt-6 text-5xl font-light leading-[0.95] tracking-[-0.025em] text-bone md:text-6xl lg:text-7xl">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
