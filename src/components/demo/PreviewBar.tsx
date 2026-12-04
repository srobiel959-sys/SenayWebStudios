// Nettleserlinja over forhåndsvisningene av eksempelsidene (byggeren, galleriet og bransjesidene).
// Merket til høyre («Eksempel») står alltid synlig: bedriftene er oppdiktet og skal aldri se ut som kunder.

export function PreviewBar({ badge, children }: { badge: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-b border-line px-4 py-3">
      <span className="flex shrink-0 gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-navy/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-navy/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-navy/15" />
      </span>
      {children ?? <span className="flex-1" aria-hidden="true" />}
      <span className="shrink-0 rounded-full border border-navy/20 px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider text-navy">
        {badge}
      </span>
    </div>
  );
}
