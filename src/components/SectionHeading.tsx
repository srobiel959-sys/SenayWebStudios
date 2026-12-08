type SectionHeadingProps = {
  id: string;
  title: string;
  lead?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  /** "xl": ekstra stor overskrift til de mørke hovedseksjonene på forsiden. */
  size?: "lg" | "xl";
};

const sizes = {
  lg: "text-[2rem] leading-[1.1] sm:text-5xl sm:leading-[1.05] lg:text-6xl",
  xl: "text-[2.4rem] leading-[1.04] sm:text-6xl sm:leading-[1.02] lg:text-[5.25rem] lg:leading-[0.98]",
};

export function SectionHeading({ id, title, lead, tone = "light", align = "left", size = "lg" }: SectionHeadingProps) {
  const muted = tone === "dark" ? "text-cream-muted" : "text-ink-muted";
  const center = align === "center";
  const width = size === "xl" ? "max-w-4xl" : center ? "max-w-3xl" : "max-w-2xl";

  return (
    <div className={center ? `mx-auto ${width} text-center` : width}>
      <h2 id={id} className={`text-balance font-display tracking-tight ${sizes[size]}`}>
        {title}
      </h2>
      {lead ? <p className={`mt-4 text-pretty text-base leading-relaxed sm:mt-6 sm:text-lg ${muted}`}>{lead}</p> : null}
    </div>
  );
}
