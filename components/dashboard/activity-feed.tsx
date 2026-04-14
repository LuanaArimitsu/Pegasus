import { ScrollArea } from "@/components/ui/scroll-area";
import { formatDateLabel } from "@/lib/utils";
import type { AuditEntry } from "@/types/domain";

interface ActivityFeedProps {
  entries: AuditEntry[];
}

export function ActivityFeed({ entries }: ActivityFeedProps) {
  return (
    <ScrollArea className="h-[320px] pr-3">
      <div className="space-y-3">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="rounded-[22px] border border-[var(--border)] bg-white/70 p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-medium">{entry.actor}</p>
              <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted-2)]">
                {entry.module}
              </span>
            </div>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{entry.action}</p>
            <p className="mt-3 text-xs text-[var(--muted-2)]">
              {formatDateLabel(entry.timestamp)}
            </p>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
