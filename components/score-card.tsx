interface ScoreCardProps {
  label: string;
  value: number | string;
  accent?: "saffron" | "moss" | "blush" | "umber";
  hint?: string;
}

const accents = {
  saffron: "from-saffron/20 to-white",
  moss: "from-moss/20 to-white",
  blush: "from-blush/20 to-white",
  umber: "from-umber/20 to-white"
} as const;

export function ScoreCard({
  label,
  value,
  accent = "saffron",
  hint
}: ScoreCardProps) {
  return (
    <div
      className={`rounded-[28px] border border-white/70 bg-gradient-to-br ${accents[accent]} p-5 shadow-panel`}
    >
      <p className="text-xs uppercase tracking-[0.18em] text-umber/70">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-4">
        <p className="font-display text-4xl text-ink">{value}</p>
        {hint ? <p className="max-w-[11rem] text-sm leading-5 text-umber/80">{hint}</p> : null}
      </div>
    </div>
  );
}
