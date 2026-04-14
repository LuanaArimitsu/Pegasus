import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
  {
    variants: {
      variant: {
        default:
          "border-[rgba(13,107,87,0.16)] bg-[rgba(13,107,87,0.1)] text-[var(--primary-strong)]",
        warning:
          "border-[rgba(184,138,24,0.18)] bg-[rgba(184,138,24,0.11)] text-[var(--warning)]",
        danger:
          "border-[rgba(177,69,52,0.18)] bg-[rgba(177,69,52,0.1)] text-[var(--danger)]",
        neutral:
          "border-[var(--border)] bg-white/65 text-[var(--muted)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
