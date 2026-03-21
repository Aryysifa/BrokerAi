export type ApplicationStatus = "pending" | "in_review" | "approved" | "declined" | "referred";
export type LoanType = "purchase" | "refinance" | "investment";

export interface Application {
  id: string;
  applicantName: string;
  email: string;
  loanAmount: number;
  propertyValue: number;
  loanType: LoanType;
  status: ApplicationStatus;
  submittedAt: string;
  riskScore: number;
  pd: number; // Probability of Default
  lgd: number; // Loss Given Default
  ead: number; // Exposure at Default
  creditScore: number;
  annualIncome: number;
  existingDebt: number;
  employmentYears: number;
  aiDecision: string;
  aiReasoning: string;
  propertyAddress: string;
  lvr: number; // Loan to Value Ratio
}

export interface PortfolioStat {
  month: string;
  approved: number;
  declined: number;
  defaults: number;
  revenue: number;
}

export interface InsightRule {
  id: string;
  metric: string;
  previousThreshold: number;
  newThreshold: number;
  impact: string;
  confidence: number;
  appliedAt: string;
}

export const mockApplications: Application[] = [
  {
    id: "APP-2024-001",
    applicantName: "Sarah Mitchell",
    email: "sarah.mitchell@email.com",
    loanAmount: 650000,
    propertyValue: 820000,
    loanType: "purchase",
    status: "approved",
    submittedAt: "2024-12-01",
    riskScore: 82,
    pd: 0.021,
    lgd: 0.35,
    ead: 650000,
    creditScore: 748,
    annualIncome: 145000,
    existingDebt: 12000,
    employmentYears: 8,
    aiDecision: "Approved",
    aiReasoning: "Strong income-to-debt ratio, stable employment history, LVR within acceptable range. Low probability of default at 2.1%. Recommended rate: 6.24% p.a.",
    propertyAddress: "42 Harbour View Rd, Sydney NSW 2000",
    lvr: 79.3,
  },
  {
    id: "APP-2024-002",
    applicantName: "James Thornton",
    email: "j.thornton@business.com",
    loanAmount: 1200000,
    propertyValue: 1400000,
    loanType: "investment",
    status: "in_review",
    submittedAt: "2024-12-03",
    riskScore: 61,
    pd: 0.048,
    lgd: 0.42,
    ead: 1200000,
    creditScore: 692,
    annualIncome: 210000,
    existingDebt: 95000,
    employmentYears: 12,
    aiDecision: "Refer",
    aiReasoning: "Investment property with high existing debt load. DTI ratio at 45% — above preferred threshold. Requires manual review of rental income projections and asset verification.",
    propertyAddress: "15/8 Collins St, Melbourne VIC 3000",
    lvr: 85.7,
  },
  {
    id: "APP-2024-003",
    applicantName: "Priya Sharma",
    email: "priya.sharma@techcorp.io",
    loanAmount: 480000,
    propertyValue: 620000,
    loanType: "purchase",
    status: "approved",
    submittedAt: "2024-12-04",
    riskScore: 91,
    pd: 0.009,
    lgd: 0.28,
    ead: 480000,
    creditScore: 801,
    annualIncome: 168000,
    existingDebt: 8500,
    employmentYears: 6,
    aiDecision: "Approved — Priority",
    aiReasoning: "Exceptional credit profile. Low LVR at 77.4%, strong savings history, minimal existing debt. Eligible for premium rate: 5.89% p.a. Fast-tracked for same-day approval.",
    propertyAddress: "7 Rosewood Lane, Brisbane QLD 4000",
    lvr: 77.4,
  },
  {
    id: "APP-2024-004",
    applicantName: "Michael Kowalski",
    email: "mkowalski@gmail.com",
    loanAmount: 390000,
    propertyValue: 430000,
    loanType: "refinance",
    status: "declined",
    submittedAt: "2024-11-28",
    riskScore: 34,
    pd: 0.142,
    lgd: 0.61,
    ead: 390000,
    creditScore: 541,
    annualIncome: 72000,
    existingDebt: 48000,
    employmentYears: 1.5,
    aiDecision: "Declined",
    aiReasoning: "Multiple risk factors identified: high DTI ratio (66%), credit impairment history, LVR exceeds 90%, short employment tenure. Default probability at 14.2% significantly exceeds maximum threshold of 8%.",
    propertyAddress: "22 Oak St, Perth WA 6000",
    lvr: 90.7,
  },
  {
    id: "APP-2024-005",
    applicantName: "Chen Wei",
    email: "chen.wei@fintech.com",
    loanAmount: 920000,
    propertyValue: 1150000,
    loanType: "purchase",
    status: "pending",
    submittedAt: "2024-12-05",
    riskScore: 74,
    pd: 0.031,
    lgd: 0.38,
    ead: 920000,
    creditScore: 723,
    annualIncome: 195000,
    existingDebt: 22000,
    employmentYears: 9,
    aiDecision: "Processing",
    aiReasoning: "Initial assessment positive. Awaiting property valuation report and payslip verification. Expected decision within 24 hours.",
    propertyAddress: "88 Pacific Hwy, Sydney NSW 2060",
    lvr: 80.0,
  },
  {
    id: "APP-2024-006",
    applicantName: "Emma Blackwood",
    email: "e.blackwood@law.com",
    loanAmount: 750000,
    propertyValue: 950000,
    loanType: "refinance",
    status: "referred",
    submittedAt: "2024-12-02",
    riskScore: 58,
    pd: 0.067,
    lgd: 0.44,
    ead: 750000,
    creditScore: 668,
    annualIncome: 185000,
    existingDebt: 61000,
    employmentYears: 15,
    aiDecision: "Refer to Senior Underwriter",
    aiReasoning: "Self-employed applicant with variable income. Last 2 years BAS statements show 18% income variation. Strong asset base offsets concerns. Manual income assessment required per policy.",
    propertyAddress: "5 High St, Adelaide SA 5000",
    lvr: 78.9,
  },
];

export const portfolioData: PortfolioStat[] = [
  { month: "Jul", approved: 142, declined: 38, defaults: 3, revenue: 2840000 },
  { month: "Aug", approved: 158, declined: 42, defaults: 2, revenue: 3160000 },
  { month: "Sep", approved: 171, declined: 35, defaults: 4, revenue: 3420000 },
  { month: "Oct", approved: 163, declined: 41, defaults: 2, revenue: 3260000 },
  { month: "Nov", approved: 189, declined: 33, defaults: 1, revenue: 3780000 },
  { month: "Dec", approved: 201, declined: 29, defaults: 2, revenue: 4020000 },
];

export const insightRules: InsightRule[] = [
  {
    id: "RULE-001",
    metric: "Max Debt-to-Income Ratio",
    previousThreshold: 48,
    newThreshold: 43,
    impact: "Reduced defaults by 23% in self-employed segment",
    confidence: 94,
    appliedAt: "2024-11-15",
  },
  {
    id: "RULE-002",
    metric: "Minimum Credit Score (Investment)",
    previousThreshold: 680,
    newThreshold: 700,
    impact: "Investment portfolio NPL rate dropped from 4.2% to 2.8%",
    confidence: 88,
    appliedAt: "2024-11-28",
  },
  {
    id: "RULE-003",
    metric: "Max LVR (High-density Apartments)",
    previousThreshold: 90,
    newThreshold: 80,
    impact: "Mitigated concentration risk in Melbourne CBD corridor",
    confidence: 91,
    appliedAt: "2024-12-01",
  },
  {
    id: "RULE-004",
    metric: "Minimum Employment Tenure",
    previousThreshold: 12,
    newThreshold: 18,
    impact: "Early arrears in <2yr employment cohort reduced by 31%",
    confidence: 86,
    appliedAt: "2024-12-03",
  },
];

export const statusColors: Record<ApplicationStatus, string> = {
  pending: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  in_review: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  approved: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  declined: "text-red-400 bg-red-400/10 border-red-400/30",
  referred: "text-purple-400 bg-purple-400/10 border-purple-400/30",
};

export const statusLabels: Record<ApplicationStatus, string> = {
  pending: "Pending",
  in_review: "In Review",
  approved: "Approved",
  declined: "Declined",
  referred: "Referred",
};

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 0,
  }).format(amount);
}
