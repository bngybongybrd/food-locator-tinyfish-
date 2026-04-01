import type { RecommendationOption } from "@/lib/domain/types";

interface RecommendationCardProps {
  option: RecommendationOption;
  active: boolean;
  onSelect: () => void;
}

export function RecommendationCard({
  option,
  active,
  onSelect
}: RecommendationCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full rounded-[30px] border p-5 text-left shadow-panel transition ${
        active
          ? "border-ink bg-ink text-white"
          : "border-white/70 bg-white/85 text-ink hover:border-umber/40 hover:bg-white"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className={`text-xs uppercase tracking-[0.18em] ${active ? "text-white/60" : "text-umber/70"}`}>
            Option {option.rank}
          </p>
          <h3 className="mt-2 font-display text-3xl">{option.profile.restaurantName}</h3>
          <p className={`mt-1 text-sm ${active ? "text-white/70" : "text-umber/80"}`}>
            {option.profile.neighborhood} · {option.profile.priceBand} ·{" "}
            {option.profile.cuisineTags.slice(0, 2).join(" · ")}
          </p>
        </div>
        <div className={`rounded-[22px] px-4 py-3 ${active ? "bg-white/10" : "bg-parchment/70"}`}>
          <p className={`text-xs uppercase tracking-[0.18em] ${active ? "text-white/55" : "text-umber/70"}`}>
            Food Score
          </p>
          <p className="mt-2 text-2xl font-medium">{option.analysis.trueScore}</p>
        </div>
      </div>
      <p className={`mt-4 text-sm leading-6 ${active ? "text-white/78" : "text-ink/78"}`}>
        {option.profile.shortPitch}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {option.profile.vibeTags.slice(0, 3).map((tag) => (
          <span
            key={`${option.profile.sampleSlug}-${tag}`}
            className={`rounded-full px-3 py-1 text-xs ${
              active ? "bg-white/10 text-white/80" : "bg-ink/6 text-ink/75"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className={`rounded-2xl p-3 ${active ? "bg-white/8" : "bg-parchment/70"}`}>
          <p className={`text-xs uppercase tracking-[0.18em] ${active ? "text-white/55" : "text-umber/70"}`}>
            Fit Score
          </p>
          <p className="mt-2 text-lg font-medium">{option.fitScore}</p>
        </div>
        <div className={`rounded-2xl p-3 ${active ? "bg-white/8" : "bg-parchment/70"}`}>
          <p className={`text-xs uppercase tracking-[0.18em] ${active ? "text-white/55" : "text-umber/70"}`}>
            Confidence
          </p>
          <p className="mt-2 text-lg font-medium">{option.analysis.confidenceLabel}</p>
        </div>
      </div>
      <ul className={`mt-4 space-y-2 text-sm leading-6 ${active ? "text-white/78" : "text-ink/80"}`}>
        {option.reasons.map((reason) => (
          <li key={`${option.profile.sampleSlug}-${reason}`}>{reason}</li>
        ))}
      </ul>
    </button>
  );
}
