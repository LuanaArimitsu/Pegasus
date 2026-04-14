import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { ExecutiveMetric } from "@/types/domain";

interface MetricCardProps {
  metric: ExecutiveMetric;
}

export function MetricCard({ metric }: MetricCardProps) {
  const Icon =
    metric.trend === "up"
      ? ArrowUpRight
      : metric.trend === "down"
        ? ArrowDownRight
        : ArrowRight;

  const variant =
    metric.trend === "down"
      ? "danger"
      : metric.trend === "up"
        ? "default"
        : "neutral";

  return (
    <Card className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-3">
        <p className="text-sm text-[var(--muted)]">{metric.label}</p>
        <div className="space-y-2">
          <h3 className="font-display text-3xl font-semibold tracking-[-0.05em]">
            {metric.value}
          </h3>
          <p className="text-sm leading-6 text-[var(--muted)]">
            {metric.description}
          </p>
        </div>
      </div>
      <Badge variant={variant} className="w-fit gap-1.5">
        <Icon className="h-3.5 w-3.5" />
        {metric.delta}
      </Badge>
    </Card>
  );
}
