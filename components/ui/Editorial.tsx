import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface SectionLabelProps {
  number?: string;
  label: string;
  className?: string;
  center?: boolean;
}

export function SectionLabel({
  number,
  label,
  className = "",
  center = false,
}: SectionLabelProps) {
  return (
    <div
      className={`flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-ash ${
        center ? "justify-center" : ""
      } ${className}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ember" aria-hidden />
      {number && <span className="text-bone/60">{number}</span>}
      <span className="h-px w-7 bg-line" aria-hidden />
      <span>{label}</span>
    </div>
  );
}

interface PillLinkProps {
  href: string;
  children: ReactNode;
  variant?: "light" | "dark" | "outline";
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

export function PillLink({
  href,
  children,
  variant = "outline",
  className = "",
  external = false,
  ariaLabel,
}: PillLinkProps) {
  const variants = {
    light: "border-bone bg-bone text-ink hover:border-bronze hover:bg-bronze",
    dark: "border-bone/25 bg-transparent text-bone hover:border-bronze hover:text-bronze",
    outline: "border-bone/25 bg-transparent text-bone hover:border-bronze hover:text-bronze",
  };
  const circle = variant === "light" ? "bg-ink text-bone" : "bg-bone text-ink";
  const classes = `group inline-flex items-center gap-4 rounded-full border py-1.5 pl-5 pr-1.5 text-[11px] font-medium tracking-[0.02em] transition-all duration-300 ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${circle}`}
        aria-hidden
      >
        <ArrowUpRight size={14} strokeWidth={1.5} />
      </span>
    </>
  );

  if (external || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={classes}>
      {content}
    </Link>
  );
}

interface CircleButtonProps {
  label: string;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}

export function CircleButton({
  label,
  onClick,
  children,
  className = "",
}: CircleButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-bone/25 text-bone transition-all duration-300 hover:border-bronze hover:bg-bronze hover:text-ink ${className}`}
    >
      {children}
    </button>
  );
}
