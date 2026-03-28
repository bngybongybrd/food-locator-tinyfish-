import type { SourceContribution, SourceDocument } from "@/lib/domain/types";
import { SourceStatusBadge } from "@/components/source-status-badge";

interface SourceCardProps {
  contribution: SourceContribution;
  document?: SourceDocument;
}

export function SourceCard({ contribution, document }: SourceCardProps) {
  return (
    <article className="rounded-[28px] border border-white/70 bg-white/85 p-5 shadow-panel backdrop-blur">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-display text-2xl text-ink">{contribution.sourceName}</p>
          <p className="text-sm text-umber/80">
            {contribution.sourceClass} · {contribution.claimCount} extracted claims
          </p>
        </div>
        <SourceStatusBadge status={contribution.status} />
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-parchment/80 p-3">
          <p className="text-xs uppercase tracking-[0.18em] text-umber/70">Weight</p>
          <p className="mt-2 text-lg font-medium text-ink">{contribution.weight.toFixed(2)}</p>
        </div>
        <div className="rounded-2xl bg-parchment/80 p-3">
          <p className="text-xs uppercase tracking-[0.18em] text-umber/70">Normalized Rating</p>
          <p className="mt-2 text-lg font-medium text-ink">
            {contribution.normalizedRating ? Math.round(contribution.normalizedRating) : "n/a"}
          </p>
        </div>
        <div className="rounded-2xl bg-parchment/80 p-3">
          <p className="text-xs uppercase tracking-[0.18em] text-umber/70">Signals</p>
          <p className="mt-2 text-sm leading-5 text-ink">{contribution.topSignals.join(" · ")}</p>
        </div>
      </div>
      {document?.summaryNotes.length ? (
        <div className="mt-4 rounded-2xl border border-mist/70 bg-parchment/60 p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-umber/70">Source Notes</p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-ink/85">
            {document.summaryNotes.slice(0, 3).map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  );
}
