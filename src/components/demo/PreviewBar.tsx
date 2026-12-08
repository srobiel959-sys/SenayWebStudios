// Nettleserlinja over forhåndsvisningene av eksempelsidene (byggeren, galleriet og bransjesidene).
// Merket til høyre («Eksempel») står alltid synlig: bedriftene er oppdiktet og skal aldri se ut som kunder.

// tone "dark" er til mørkeblå bunn (utstillingsvinduet på forsiden).

export function PreviewBar({ badge, children, tone = "light" }: { badge: string; children?: React.ReactNode; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const dot = `h-2.5 w-2.5 rounded-full ${dark ? "bg-white/20" : "bg-navy/15"}`;
  return (
    <div className={`flex items-center gap-3 border-b px-4 py-3 ${dark ? "border-white/10" : "border-line"}`}>
      <span className="flex shrink-0 gap-1.5" aria-hidden="true">
        <span className={dot} />
        <span className={dot} />
        <span className={dot} />
      </span>
      {children ?? <span className="flex-1" aria-hidden="true" />}
      <span
        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider ${dark ? "border-white/25 text-cream" : "border-navy/20 text-navy"}`}
      >
        {badge}
      </span>
    </div>
  );
}
