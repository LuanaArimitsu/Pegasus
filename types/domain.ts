export type TenantPlan = "Start" | "Scale" | "Enterprise";
export type TrendDirection = "up" | "down" | "flat";
export type Priority = "Alta" | "Media" | "Baixa";
export type PaymentMethod = "PIX" | "CARD";
export type IntegrationState = "configured" | "pending";

export interface OrganizationSummary {
  id: string;
  name: string;
  slug: string;
  segment: string;
  plan: TenantPlan;
  activeUsers: number;
  mrr: number;
  monthlyRevenue: number;
  cashPosition: number;
  tenantHealth: number;
}

export interface ExecutiveMetric {
  id: string;
  label: string;
  value: string;
  description: string;
  trend: TrendDirection;
  delta: string;
}

export interface DealCard {
  id: string;
  title: string;
  company: string;
  owner: string;
  value: number;
  probability: number;
}

export interface PipelineStage {
  id: string;
  title: string;
  target: number;
  totalValue: number;
  deals: DealCard[];
}

export interface TaskItem {
  id: string;
  title: string;
  dueDate: string;
  owner: string;
  priority: Priority;
  module: "CRM" | "Financeiro" | "Admin";
}

export interface LeadItem {
  id: string;
  company: string;
  contact: string;
  source: string;
  score: number;
  owner: string;
  status: string;
  estimatedValue: number;
}

export interface FinancialRecord {
  id: string;
  description: string;
  dueDate: string;
  amount: number;
  status: string;
  counterparty: string;
  category: string;
}

export interface CashflowPoint {
  month: string;
  inflow: number;
  outflow: number;
  net: number;
}

export interface RiskSignal {
  id: string;
  title: string;
  description: string;
  impact: string;
  severity: "Critico" | "Moderado" | "Controle";
}

export interface AuditEntry {
  id: string;
  actor: string;
  action: string;
  module: string;
  timestamp: string;
}

export interface IntegrationCard {
  id: string;
  name: string;
  description: string;
  status: IntegrationState;
  detail: string;
}

export interface PlanCard {
  id: string;
  name: TenantPlan;
  price: string;
  audience: string;
  highlights: string[];
}
