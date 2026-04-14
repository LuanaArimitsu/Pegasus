import type {
  AuditEntry,
  CashflowPoint,
  ExecutiveMetric,
  FinancialRecord,
  IntegrationCard,
  LeadItem,
  OrganizationSummary,
  PipelineStage,
  PlanCard,
  RiskSignal,
  TaskItem,
} from "@/types/domain";

export const organization: OrganizationSummary = {
  id: "org_pegasus",
  name: "Pegasus Holdings",
  slug: "pegasus-holdings",
  segment: "Consultoria financeira e operacao comercial",
  plan: "Scale",
  activeUsers: 24,
  mrr: 248000,
  monthlyRevenue: 1874000,
  cashPosition: 612000,
  tenantHealth: 92,
};

export const executiveMetrics: ExecutiveMetric[] = [
  {
    id: "pipeline",
    label: "Pipeline qualificado",
    value: "R$ 3,8 mi",
    description: "Oportunidades ativas com probabilidade acima de 40%",
    trend: "up",
    delta: "+14,2%",
  },
  {
    id: "receivables",
    label: "Contas a receber",
    value: "R$ 482 mil",
    description: "Previsto para os proximos 30 dias",
    trend: "up",
    delta: "+9,1%",
  },
  {
    id: "cash",
    label: "Caixa projetado",
    value: "R$ 691 mil",
    description: "Saldo estimado ao fim do ciclo atual",
    trend: "flat",
    delta: "+0,8%",
  },
  {
    id: "risk",
    label: "Risco operacional",
    value: "11,3%",
    description: "Clientes com atraso ou queda de engajamento",
    trend: "down",
    delta: "-3,4%",
  },
];

export const pipelineStages: PipelineStage[] = [
  {
    id: "new",
    title: "Origem",
    target: 18,
    totalValue: 420000,
    deals: [
      {
        id: "deal_1",
        title: "Expansao regional",
        company: "Vertice Capital",
        owner: "Larissa",
        value: 180000,
        probability: 32,
      },
      {
        id: "deal_2",
        title: "Implantacao finance ops",
        company: "Grupo Atlas",
        owner: "Nina",
        value: 240000,
        probability: 28,
      },
    ],
  },
  {
    id: "diagnosis",
    title: "Diagnostico",
    target: 12,
    totalValue: 880000,
    deals: [
      {
        id: "deal_3",
        title: "RevOps multiempresa",
        company: "Prime Grid",
        owner: "Pedro",
        value: 310000,
        probability: 52,
      },
      {
        id: "deal_4",
        title: "BPO financeiro",
        company: "Verde Foods",
        owner: "Ana",
        value: 570000,
        probability: 61,
      },
    ],
  },
  {
    id: "proposal",
    title: "Proposta",
    target: 9,
    totalValue: 1560000,
    deals: [
      {
        id: "deal_5",
        title: "Reestrutura de cobranca",
        company: "Metrica Health",
        owner: "Renato",
        value: 680000,
        probability: 74,
      },
      {
        id: "deal_6",
        title: "Hub comercial",
        company: "Lumina Energia",
        owner: "Bea",
        value: 880000,
        probability: 69,
      },
    ],
  },
  {
    id: "closing",
    title: "Fechamento",
    target: 5,
    totalValue: 960000,
    deals: [
      {
        id: "deal_7",
        title: "Operacao full-funnel",
        company: "Acqua Group",
        owner: "Jade",
        value: 440000,
        probability: 88,
      },
      {
        id: "deal_8",
        title: "Control tower financeiro",
        company: "Rota Sul",
        owner: "Samuel",
        value: 520000,
        probability: 91,
      },
    ],
  },
];

export const leadQueue: LeadItem[] = [
  {
    id: "lead_1",
    company: "Mira Labs",
    contact: "Julia Costa",
    source: "Outbound SDR",
    score: 91,
    owner: "Larissa",
    status: "Quente",
    estimatedValue: 180000,
  },
  {
    id: "lead_2",
    company: "Titan Agro",
    contact: "Marcos Vieira",
    source: "Referral",
    score: 87,
    owner: "Pedro",
    status: "Em contato",
    estimatedValue: 260000,
  },
  {
    id: "lead_3",
    company: "Soma Dental",
    contact: "Camila Teles",
    source: "Evento",
    score: 73,
    owner: "Ana",
    status: "Diagnostico",
    estimatedValue: 90000,
  },
  {
    id: "lead_4",
    company: "Orbe Tech",
    contact: "Felipe Simas",
    source: "Inbound",
    score: 68,
    owner: "Renato",
    status: "Nutrir",
    estimatedValue: 135000,
  },
];

export const tasks: TaskItem[] = [
  {
    id: "task_1",
    title: "Revisar forecast do cluster enterprise",
    dueDate: "2026-04-14",
    owner: "Nina",
    priority: "Alta",
    module: "CRM",
  },
  {
    id: "task_2",
    title: "Aprovar lote de pagamentos operacionais",
    dueDate: "2026-04-13",
    owner: "Samuel",
    priority: "Alta",
    module: "Financeiro",
  },
  {
    id: "task_3",
    title: "Auditar nova role de cobranca",
    dueDate: "2026-04-16",
    owner: "Jade",
    priority: "Media",
    module: "Admin",
  },
  {
    id: "task_4",
    title: "Agendar follow-up com cliente em atraso",
    dueDate: "2026-04-15",
    owner: "Bea",
    priority: "Media",
    module: "CRM",
  },
];

export const receivables: FinancialRecord[] = [
  {
    id: "rec_1",
    description: "Mensalidade Enterprise - Lumina Energia",
    dueDate: "2026-04-16",
    amount: 120000,
    status: "Previsto",
    counterparty: "Lumina Energia",
    category: "Receita recorrente",
  },
  {
    id: "rec_2",
    description: "Projeto de implantacao - Acqua Group",
    dueDate: "2026-04-19",
    amount: 78000,
    status: "Em cobranca",
    counterparty: "Acqua Group",
    category: "Projeto",
  },
  {
    id: "rec_3",
    description: "Setup financeiro - Prime Grid",
    dueDate: "2026-04-25",
    amount: 65000,
    status: "Atrasado",
    counterparty: "Prime Grid",
    category: "Implantacao",
  },
];

export const payables: FinancialRecord[] = [
  {
    id: "pay_1",
    description: "Equipe terceirizada SDR",
    dueDate: "2026-04-15",
    amount: 22000,
    status: "Agendado",
    counterparty: "Orbit Sales",
    category: "Comercial",
  },
  {
    id: "pay_2",
    description: "Infra cloud + observabilidade",
    dueDate: "2026-04-18",
    amount: 12400,
    status: "Agendado",
    counterparty: "Stack Cloud",
    category: "Tecnologia",
  },
  {
    id: "pay_3",
    description: "Consultoria fiscal",
    dueDate: "2026-04-22",
    amount: 8600,
    status: "Pendente",
    counterparty: "Tax Partners",
    category: "Compliance",
  },
];

export const cashflow: CashflowPoint[] = [
  { month: "Mai", inflow: 520000, outflow: 228000, net: 292000 },
  { month: "Jun", inflow: 610000, outflow: 251000, net: 359000 },
  { month: "Jul", inflow: 580000, outflow: 267000, net: 313000 },
  { month: "Ago", inflow: 642000, outflow: 276000, net: 366000 },
  { month: "Set", inflow: 690000, outflow: 285000, net: 405000 },
  { month: "Out", inflow: 722000, outflow: 301000, net: 421000 },
];

export const riskSignals: RiskSignal[] = [
  {
    id: "risk_1",
    title: "Prime Grid em atraso superior a 12 dias",
    description: "Chance de empurrar o caixa de abril em 5,8 pontos.",
    impact: "Aciona playbook de cobranca e trava novos descontos.",
    severity: "Critico",
  },
  {
    id: "risk_2",
    title: "Concentracao de pipeline em duas contas enterprise",
    description: "44% do forecast comercial depende de dois fechamentos.",
    impact: "Reforcar sourcing em mid-market nos proximos 10 dias.",
    severity: "Moderado",
  },
  {
    id: "risk_3",
    title: "RLS sem service role no ambiente atual",
    description: "Auth publica pronto, mas jobs administrativos ainda nao.",
    impact: "Configurar chave segura antes do deploy de producao.",
    severity: "Controle",
  },
];

export const auditFeed: AuditEntry[] = [
  {
    id: "audit_1",
    actor: "Larissa",
    action: "atualizou forecast do deal Lumina Energia",
    module: "CRM",
    timestamp: "2026-04-12T01:12:00.000Z",
  },
  {
    id: "audit_2",
    actor: "Samuel",
    action: "agendou pagamento de infraestrutura",
    module: "Financeiro",
    timestamp: "2026-04-12T00:45:00.000Z",
  },
  {
    id: "audit_3",
    actor: "Jade",
    action: "criou nova role de auditoria",
    module: "Admin",
    timestamp: "2026-04-11T22:18:00.000Z",
  },
  {
    id: "audit_4",
    actor: "Webhook AbacatePay",
    action: "marcou billing.paid como conciliado",
    module: "Cobrancas",
    timestamp: "2026-04-11T20:09:00.000Z",
  },
];

export const integrations: IntegrationCard[] = [
  {
    id: "supabase",
    name: "Supabase",
    description: "Auth, Postgres, Realtime, Storage e RLS por organizacao.",
    status: "pending",
    detail: "Schema SQL e clientes prontos. Falta apontar variaveis reais.",
  },
  {
    id: "vercel",
    name: "Vercel",
    description: "Deploy, cron jobs, edge functions e observabilidade.",
    status: "pending",
    detail: "Projeto preparado para App Router. Falta conectar o repositorio.",
  },
  {
    id: "abacatepay",
    name: "AbacatePay",
    description: "Checkout PIX e cartao, webhooks e cobrancas one-time.",
    status: "pending",
    detail: "Client HTTP e webhook validados no app. Falta token de producao.",
  },
  {
    id: "sentry",
    name: "Sentry",
    description: "Erros de runtime, logs estruturados e rastreamento de falhas.",
    status: "pending",
    detail: "Dependencia pronta. Falta DSN e tunel opcional.",
  },
];

export const pricingPlans: PlanCard[] = [
  {
    id: "start",
    name: "Start",
    price: "R$ 499",
    audience: "Times que precisam sair do caos operacional.",
    highlights: [
      "CRM base com pipeline e tarefas",
      "Contas a pagar e receber",
      "1 empresa e 5 usuarios",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    price: "R$ 1.490",
    audience: "Operacoes multi-area com previsibilidade e governanca.",
    highlights: [
      "Multiempresa + RBAC",
      "DRE gerencial, centro de custo e forecast",
      "Integracoes e webhooks",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Sob consulta",
    audience: "Times que exigem seguranca, automacao e visibilidade executiva.",
    highlights: [
      "RLS enterprise e trilha de auditoria completa",
      "Dashboards customizaveis e alertas inteligentes",
      "SLA, onboarding e arquitetura dedicada",
    ],
  },
];
