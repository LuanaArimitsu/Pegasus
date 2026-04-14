"use client";

import { ChevronDown, Sparkles } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { OrganizationSummary } from "@/types/domain";

interface OrgSwitcherProps {
  organization: OrganizationSummary;
}

export function OrgSwitcher({ organization }: OrgSwitcherProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex w-full items-center justify-between rounded-[22px] border border-[var(--border)] bg-white/80 px-4 py-3 text-left shadow-sm outline-none">
        <div>
          <p className="font-medium">{organization.name}</p>
          <p className="text-xs text-[var(--muted)]">
            {organization.plan} · {organization.segment}
          </p>
        </div>
        <ChevronDown className="h-4 w-4 text-[var(--muted)]" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem>
          <Sparkles className="mr-2 h-4 w-4" />
          {organization.name}
        </DropdownMenuItem>
        <DropdownMenuItem>Grupo Atlas</DropdownMenuItem>
        <DropdownMenuItem>Acqua Group</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
