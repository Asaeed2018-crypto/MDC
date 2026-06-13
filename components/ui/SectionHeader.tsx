import clsx from "clsx";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean; // true = on dark background
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={clsx("mb-12", align === "center" ? "text-center" : "text-left")}>
      {/* Electric Teal eyebrow label — never as body text, used as label accent */}
      <span
        className={clsx(
          "inline-block mb-3 text-xs font-mono font-semibold tracking-[0.2em] uppercase",
          "px-3 py-1 rounded-full border",
          light
            ? "border-electric-teal/40 text-electric-teal bg-electric-teal/10"
            : "border-signal-blue/30 text-signal-blue bg-signal-blue/8"
        )}
      >
        {eyebrow}
      </span>
      <h2
        className={clsx(
          "text-3xl md:text-4xl font-bold tracking-tight text-balance",
          light ? "text-white" : "text-depth"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={clsx(
            "mt-4 text-lg max-w-2xl",
            align === "center" && "mx-auto",
            light ? "text-sky" : "text-slate"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
