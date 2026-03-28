import type { SourceStatus } from "@/lib/domain/types";

const toneByStatus: Record<SourceStatus, string> = {
  success: "bg-moss/15 text-moss",
  partial: "bg-saffron/20 text-umber",
  failed: "bg-blush/20 text-blush",
  skipped: "bg-ink/10 text-ink/60",
  not_applicable: "bg-ink/10 text-ink/60"
};

export function SourceStatusBadge({ status }: { status: SourceStatus }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${toneByStatus[status]}`}>
      {status.replace("_", " ")}
    </span>
  );
}
