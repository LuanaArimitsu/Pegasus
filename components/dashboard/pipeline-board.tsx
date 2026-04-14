import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { PipelineStage } from "@/types/domain";

interface PipelineBoardProps {
  stages: PipelineStage[];
}

export function PipelineBoard({ stages }: PipelineBoardProps) {
  return (
    <div className="grid gap-4 xl:grid-cols-4">
      {stages.map((stage) => (
        <Card key={stage.id} className="flex h-full flex-col gap-4 p-4">
          <CardHeader className="mb-0">
            <div className="flex items-center justify-between gap-3">
              <CardTitle className="text-lg">{stage.title}</CardTitle>
              <Badge variant="neutral">{stage.deals.length} deals</Badge>
            </div>
            <CardDescription>
              Meta: {stage.target} oportunidades · Total {formatCurrency(stage.totalValue)}
            </CardDescription>
          </CardHeader>
          <div className="space-y-3">
            {stage.deals.map((deal) => (
              <div
                key={deal.id}
                className="rounded-[22px] border border-[var(--border)] bg-white/75 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{deal.title}</p>
                    <p className="text-sm text-[var(--muted)]">{deal.company}</p>
                  </div>
                  <Badge variant="default">{deal.probability}%</Badge>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-[var(--muted)]">
                  <span>{deal.owner}</span>
                  <strong className="font-medium text-[var(--foreground)]">
                    {formatCurrency(deal.value)}
                  </strong>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
