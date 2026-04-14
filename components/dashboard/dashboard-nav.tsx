"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bot,
  BriefcaseBusiness,
  Building2,
  CreditCard,
  ShieldCheck,
} from "lucide-react";
import { dashboardNavigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const icons = [
  BarChart3,
  BriefcaseBusiness,
  CreditCard,
  Bot,
  Building2,
  ShieldCheck,
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {dashboardNavigation.map((item, index) => {
        const Icon = icons[index];
        const isNestedDashboardRoute = item.href.startsWith("/dashboard/");
        const active =
          pathname === item.href ||
          (isNestedDashboardRoute && pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href as Route}
            className={cn(
              "flex items-center gap-3 rounded-[20px] px-4 py-3 text-sm transition-colors",
              active
                ? "bg-[var(--primary)] text-white"
                : "text-[var(--muted)] hover:bg-white/60 hover:text-[var(--foreground)]",
            )}
          >
            <Icon className="h-4 w-4" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
