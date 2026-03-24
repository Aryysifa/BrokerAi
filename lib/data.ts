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

// ─── New Lender Portal Types ───────────────────────────────────────────────

export type WorkflowStatus =
  | "new_submission"
  | "initial_assessment"
  | "awaiting_documents"
  | "credit_assessment"
  | "conditionally_approved"
  | "formally_approved"
  | "declined"
  | "withdrawn"
  | "settled";

export type Priority = "urgent" | "high" | "normal" | "low";

export interface Condition {
  id: string;
  type: "pre_approval" | "pre_settlement" | "post_settlement";
  description: string;
  responsibleParty: "borrower" | "solicitor" | "broker" | "lender";
  status: "outstanding" | "received" | "waived" | "satisfied";
  dueDate: string;
  receivedDate?: string;
  linkedDocId?: string;
  notes?: string;
}

export interface Note {
  id: string;
  author: string;
  authorRole: string;
  content: string;
  createdAt: string;
  isInternal: boolean;
  mentions?: string[];
}

export interface AuditEvent {
  id: string;
  action: string;
  performedBy: string;
  performedAt: string;
  detail: string;
  fieldChanged?: string;
  oldValue?: string;
  newValue?: string;
}

export interface QueueApplication {
  id: string;
  applicantName: string;
  loanAmount: number;
  loanType: LoanType;
  workflowStatus: WorkflowStatus;
  priority: Priority;
  assignedTo: string;
  submittedAt: string;
  lastActionAt: string;
  slaDeadline: string;
  slaBreached: boolean;
  brokerName: string;
  riskScore: number;
  propertyAddress: string;
  flagged: boolean;
  flagReason?: string;
}

// ─── Mock Queue Data ───────────────────────────────────────────────────────

export const mockQueue: QueueApplication[] = [
  {
    id: "APP-2024-005",
    applicantName: "Chen Wei",
    loanAmount: 920000,
    loanType: "purchase",
    workflowStatus: "initial_assessment",
    priority: "urgent",
    assignedTo: "Sarah K.",
    submittedAt: "2024-12-04T09:15:00",
    lastActionAt: "2024-12-04T14:32:00",
    slaDeadline: "2024-12-05T09:15:00",
    slaBreached: true,
    brokerName: "Apex Finance Group",
    riskScore: 74,
    propertyAddress: "88 Pacific Hwy, Sydney NSW 2060",
    flagged: true,
    flagReason: "SLA breached — 26hrs in initial assessment",
  },
  {
    id: "APP-2024-006",
    applicantName: "Emma Blackwood",
    loanAmount: 750000,
    loanType: "refinance",
    workflowStatus: "awaiting_documents",
    priority: "high",
    assignedTo: "James R.",
    submittedAt: "2024-12-02T11:00:00",
    lastActionAt: "2024-12-03T16:20:00",
    slaDeadline: "2024-12-05T17:00:00",
    slaBreached: false,
    brokerName: "Premier Mortgage Solutions",
    riskScore: 58,
    propertyAddress: "5 High St, Adelaide SA 5000",
    flagged: true,
    flagReason: "Self-employed — income verification required",
  },
  {
    id: "APP-2024-002",
    applicantName: "James Thornton",
    loanAmount: 1200000,
    loanType: "investment",
    workflowStatus: "credit_assessment",
    priority: "high",
    assignedTo: "Sarah K.",
    submittedAt: "2024-12-03T08:45:00",
    lastActionAt: "2024-12-04T10:15:00",
    slaDeadline: "2024-12-06T08:45:00",
    slaBreached: false,
    brokerName: "Capital Brokers Pty Ltd",
    riskScore: 61,
    propertyAddress: "15/8 Collins St, Melbourne VIC 3000",
    flagged: false,
  },
  {
    id: "APP-2024-007",
    applicantName: "Olivia Chen",
    loanAmount: 540000,
    loanType: "purchase",
    workflowStatus: "new_submission",
    priority: "normal",
    assignedTo: "Unassigned",
    submittedAt: "2024-12-05T07:30:00",
    lastActionAt: "2024-12-05T07:30:00",
    slaDeadline: "2024-12-07T07:30:00",
    slaBreached: false,
    brokerName: "Apex Finance Group",
    riskScore: 0,
    propertyAddress: "3 Elm Ct, Brisbane QLD 4101",
    flagged: false,
  },
  {
    id: "APP-2024-008",
    applicantName: "Marcus O'Brien",
    loanAmount: 870000,
    loanType: "purchase",
    workflowStatus: "conditionally_approved",
    priority: "normal",
    assignedTo: "James R.",
    submittedAt: "2024-11-28T13:00:00",
    lastActionAt: "2024-12-04T09:45:00",
    slaDeadline: "2024-12-10T13:00:00",
    slaBreached: false,
    brokerName: "Premier Mortgage Solutions",
    riskScore: 79,
    propertyAddress: "22 Banksia Ave, Perth WA 6005",
    flagged: false,
  },
  {
    id: "APP-2024-001",
    applicantName: "Sarah Mitchell",
    loanAmount: 650000,
    loanType: "purchase",
    workflowStatus: "formally_approved",
    priority: "low",
    assignedTo: "Sarah K.",
    submittedAt: "2024-12-01T10:00:00",
    lastActionAt: "2024-12-04T15:00:00",
    slaDeadline: "2024-12-15T10:00:00",
    slaBreached: false,
    brokerName: "Apex Finance Group",
    riskScore: 82,
    propertyAddress: "42 Harbour View Rd, Sydney NSW 2000",
    flagged: false,
  },
];

export const mockConditions: Record<string, Condition[]> = {
  "APP-2024-001": [
    { id: "C001", type: "pre_approval", description: "Provide last 2 payslips", responsibleParty: "borrower", status: "satisfied", dueDate: "2024-12-03", receivedDate: "2024-12-02" },
    { id: "C002", type: "pre_approval", description: "3 months bank statements", responsibleParty: "borrower", status: "satisfied", dueDate: "2024-12-03", receivedDate: "2024-12-02" },
    { id: "C003", type: "pre_settlement", description: "Building & contents insurance policy noting lender's interest", responsibleParty: "borrower", status: "outstanding", dueDate: "2024-12-20" },
    { id: "C004", type: "pre_settlement", description: "Signed loan documents returned to solicitor", responsibleParty: "solicitor", status: "outstanding", dueDate: "2024-12-18" },
    { id: "C005", type: "pre_settlement", description: "Property valuation confirmation", responsibleParty: "lender", status: "satisfied", dueDate: "2024-12-05", receivedDate: "2024-12-04" },
    { id: "C006", type: "post_settlement", description: "First mortgage registered on title within 30 days", responsibleParty: "solicitor", status: "outstanding", dueDate: "2025-01-15" },
  ],
  "APP-2024-002": [
    { id: "C007", type: "pre_approval", description: "Last 2 years tax returns", responsibleParty: "borrower", status: "outstanding", dueDate: "2024-12-07" },
    { id: "C008", type: "pre_approval", description: "Rental income evidence (lease agreements)", responsibleParty: "borrower", status: "received", dueDate: "2024-12-07", receivedDate: "2024-12-04" },
    { id: "C009", type: "pre_approval", description: "Current mortgage statement for existing property", responsibleParty: "borrower", status: "outstanding", dueDate: "2024-12-07" },
  ],
};

export const mockNotes: Record<string, Note[]> = {
  "APP-2024-001": [
    { id: "N001", author: "Sarah K.", authorRole: "Senior Underwriter", content: "Reviewed financials — strong serviceability. Recommend approval at 6.24% p.a. standard variable. No exceptions required.", createdAt: "2024-12-02T14:30:00", isInternal: true },
    { id: "N002", author: "James R.", authorRole: "Credit Manager", content: "Concur with assessment. Approved. Conditions issued to broker.", createdAt: "2024-12-04T15:00:00", isInternal: true },
    { id: "N003", author: "System", authorRole: "Automated", content: "Formal approval letter generated and sent to broker: Apex Finance Group.", createdAt: "2024-12-04T15:01:00", isInternal: false },
  ],
  "APP-2024-002": [
    { id: "N004", author: "Sarah K.", authorRole: "Senior Underwriter", content: "Investment application — DTI at 45%, above preferred threshold. Requested tax returns and rental schedule. Awaiting documents before can proceed to credit.", createdAt: "2024-12-03T11:00:00", isInternal: true },
    { id: "N005", author: "Broker Portal", authorRole: "Capital Brokers Pty Ltd", content: "Lease agreements uploaded. Tax returns to follow by EOD Friday.", createdAt: "2024-12-04T09:00:00", isInternal: false },
  ],
};

export const mockAudit: Record<string, AuditEvent[]> = {
  "APP-2024-001": [
    { id: "A001", action: "Application Submitted", performedBy: "Apex Finance Group (Broker)", performedAt: "2024-12-01T10:00:00", detail: "Application submitted via broker portal" },
    { id: "A002", action: "AI Assessment Completed", performedBy: "System", performedAt: "2024-12-01T10:03:00", detail: "Risk score: 82. PD: 2.1%. Recommendation: Approve" },
    { id: "A003", action: "Assigned", performedBy: "James R.", performedAt: "2024-12-01T10:15:00", detail: "Assigned to Sarah K. for initial assessment" },
    { id: "A004", action: "Status Changed", performedBy: "Sarah K.", performedAt: "2024-12-02T09:00:00", detail: "Status updated", fieldChanged: "workflowStatus", oldValue: "new_submission", newValue: "initial_assessment" },
    { id: "A005", action: "Documents Verified", performedBy: "Sarah K.", performedAt: "2024-12-02T14:25:00", detail: "Payslips and bank statements verified. Income confirmed at $145,000 p.a." },
    { id: "A006", action: "Credit Assessment Submitted", performedBy: "Sarah K.", performedAt: "2024-12-02T14:30:00", detail: "Credit memo submitted for senior review" },
    { id: "A007", action: "Formally Approved", performedBy: "James R.", performedAt: "2024-12-04T15:00:00", detail: "Formal approval issued. Rate: 6.24% p.a. Term: 30 years." },
  ],
};

export const workflowStatusLabels: Record<WorkflowStatus, string> = {
  new_submission: "New Submission",
  initial_assessment: "Initial Assessment",
  awaiting_documents: "Awaiting Documents",
  credit_assessment: "Credit Assessment",
  conditionally_approved: "Conditionally Approved",
  formally_approved: "Formally Approved",
  declined: "Declined",
  withdrawn: "Withdrawn",
  settled: "Settled",
};

export const workflowStatusColors: Record<WorkflowStatus, string> = {
  new_submission: "text-slate-400 bg-slate-400/10 border-slate-400/30",
  initial_assessment: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  awaiting_documents: "text-amber-400 bg-amber-400/10 border-amber-400/30",
  credit_assessment: "text-purple-400 bg-purple-400/10 border-purple-400/30",
  conditionally_approved: "text-cyan-400 bg-cyan-400/10 border-cyan-400/30",
  formally_approved: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  declined: "text-red-400 bg-red-400/10 border-red-400/30",
  withdrawn: "text-zinc-400 bg-zinc-400/10 border-zinc-400/30",
  settled: "text-teal-400 bg-teal-400/10 border-teal-400/30",
};

export const priorityColors: Record<Priority, string> = {
  urgent: "text-red-400 bg-red-400/10 border-red-400/30",
  high: "text-orange-400 bg-orange-400/10 border-orange-400/30",
  normal: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  low: "text-slate-400 bg-slate-400/10 border-slate-400/30",
};

export function getSLAHours(submittedAt: string, deadline: string): number {
  return Math.round((new Date(deadline).getTime() - new Date(submittedAt).getTime()) / 3600000);
}

export function getAgeHours(submittedAt: string): number {
  const now = new Date("2024-12-05T12:00:00");
  return Math.round((now.getTime() - new Date(submittedAt).getTime()) / 3600000);
}

// ─── Customer / Borrower Profiles ─────────────────────────────────────────

export interface CustomerProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  employerName: string;
  employmentType: "PAYG" | "Self-Employed" | "Contractor";
  annualIncome: number;
  creditScore: number;
  creditScoreTrend: "improving" | "stable" | "declining";
  applicationIds: string[];
  totalBorrowed: number;
  activeLoans: number;
  defaultHistory: boolean;
  onboardedAt: string;
  segment: "retail" | "premium" | "private";
  relationshipManager?: string;
}

export const mockCustomers: CustomerProfile[] = [
  {
    id: "CUST-001",
    firstName: "Sarah",
    lastName: "Mitchell",
    email: "sarah.mitchell@email.com",
    phone: "+61 412 345 678",
    dateOfBirth: "1985-03-12",
    address: "42 Harbour View Rd, Sydney NSW 2000",
    employerName: "Deloitte Australia",
    employmentType: "PAYG",
    annualIncome: 145000,
    creditScore: 748,
    creditScoreTrend: "improving",
    applicationIds: ["APP-2024-001"],
    totalBorrowed: 650000,
    activeLoans: 1,
    defaultHistory: false,
    onboardedAt: "2024-12-01",
    segment: "premium",
    relationshipManager: "Sarah K.",
  },
  {
    id: "CUST-002",
    firstName: "James",
    lastName: "Thornton",
    email: "j.thornton@business.com",
    phone: "+61 421 987 654",
    dateOfBirth: "1978-07-24",
    address: "15/8 Collins St, Melbourne VIC 3000",
    employerName: "Thornton Capital Pty Ltd",
    employmentType: "Self-Employed",
    annualIncome: 210000,
    creditScore: 692,
    creditScoreTrend: "stable",
    applicationIds: ["APP-2024-002"],
    totalBorrowed: 1200000,
    activeLoans: 2,
    defaultHistory: false,
    onboardedAt: "2024-12-03",
    segment: "private",
    relationshipManager: "James R.",
  },
  {
    id: "CUST-003",
    firstName: "Priya",
    lastName: "Sharma",
    email: "priya.sharma@techcorp.io",
    phone: "+61 435 111 222",
    dateOfBirth: "1990-11-05",
    address: "7 Rosewood Lane, Brisbane QLD 4000",
    employerName: "TechCorp Australia",
    employmentType: "PAYG",
    annualIncome: 168000,
    creditScore: 801,
    creditScoreTrend: "improving",
    applicationIds: ["APP-2024-003"],
    totalBorrowed: 480000,
    activeLoans: 1,
    defaultHistory: false,
    onboardedAt: "2024-12-04",
    segment: "premium",
    relationshipManager: "Sarah K.",
  },
  {
    id: "CUST-004",
    firstName: "Michael",
    lastName: "Kowalski",
    email: "mkowalski@gmail.com",
    phone: "+61 408 777 333",
    dateOfBirth: "1982-05-18",
    address: "22 Oak St, Perth WA 6000",
    employerName: "WA Construction Ltd",
    employmentType: "PAYG",
    annualIncome: 72000,
    creditScore: 541,
    creditScoreTrend: "declining",
    applicationIds: ["APP-2024-004"],
    totalBorrowed: 0,
    activeLoans: 0,
    defaultHistory: true,
    onboardedAt: "2024-11-28",
    segment: "retail",
  },
  {
    id: "CUST-005",
    firstName: "Chen",
    lastName: "Wei",
    email: "chen.wei@fintech.com",
    phone: "+61 447 222 888",
    dateOfBirth: "1987-09-30",
    address: "88 Pacific Hwy, Sydney NSW 2060",
    employerName: "FinTech Ventures",
    employmentType: "PAYG",
    annualIncome: 195000,
    creditScore: 723,
    creditScoreTrend: "stable",
    applicationIds: ["APP-2024-005"],
    totalBorrowed: 0,
    activeLoans: 0,
    defaultHistory: false,
    onboardedAt: "2024-12-05",
    segment: "premium",
    relationshipManager: "Sarah K.",
  },
];

// ─── Broker Profiles ───────────────────────────────────────────────────────

export interface BrokerProfile {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  licenceNumber: string;
  accreditationStatus: "accredited" | "provisional" | "suspended" | "expired";
  accreditedSince: string;
  aggregatorGroup: string;
  state: string;
  applicationIds: string[];
  totalLodged: number;
  totalApproved: number;
  totalSettled: number;
  totalVolume: number;
  defaultRate: number; // percentage
  avgTurnaroundDays: number;
  lastActivityAt: string;
  tier: "platinum" | "gold" | "silver" | "standard";
  notes?: string;
}

export const mockBrokers: BrokerProfile[] = [
  {
    id: "BRK-001",
    name: "Alex Nguyen",
    company: "Apex Finance Group",
    email: "alex.nguyen@apexfinance.com.au",
    phone: "+61 2 9876 5432",
    licenceNumber: "ACL-123456",
    accreditationStatus: "accredited",
    accreditedSince: "2019-03-01",
    aggregatorGroup: "AFG",
    state: "NSW",
    applicationIds: ["APP-2024-001", "APP-2024-005", "APP-2024-007"],
    totalLodged: 142,
    totalApproved: 118,
    totalSettled: 114,
    totalVolume: 87400000,
    defaultRate: 0.9,
    avgTurnaroundDays: 3.2,
    lastActivityAt: "2024-12-05",
    tier: "platinum",
  },
  {
    id: "BRK-002",
    name: "Rachel Kim",
    company: "Premier Mortgage Solutions",
    email: "rachel.kim@premiermortgage.com.au",
    phone: "+61 3 8765 4321",
    licenceNumber: "ACL-789012",
    accreditationStatus: "accredited",
    accreditedSince: "2021-06-15",
    aggregatorGroup: "Connective",
    state: "VIC",
    applicationIds: ["APP-2024-006", "APP-2024-008"],
    totalLodged: 76,
    totalApproved: 59,
    totalSettled: 55,
    totalVolume: 41200000,
    defaultRate: 1.8,
    avgTurnaroundDays: 4.1,
    lastActivityAt: "2024-12-04",
    tier: "gold",
  },
  {
    id: "BRK-003",
    name: "David Park",
    company: "Capital Brokers Pty Ltd",
    email: "d.park@capitalbrokers.com.au",
    phone: "+61 7 3456 7890",
    licenceNumber: "ACL-345678",
    accreditationStatus: "accredited",
    accreditedSince: "2017-11-20",
    aggregatorGroup: "PLAN Australia",
    state: "QLD",
    applicationIds: ["APP-2024-002"],
    totalLodged: 203,
    totalApproved: 171,
    totalSettled: 168,
    totalVolume: 156800000,
    defaultRate: 1.2,
    avgTurnaroundDays: 2.8,
    lastActivityAt: "2024-12-03",
    tier: "platinum",
  },
  {
    id: "BRK-004",
    name: "Natalie Russo",
    company: "Russo Finance & Lending",
    email: "natalie@russofinance.com.au",
    phone: "+61 8 9012 3456",
    licenceNumber: "ACL-901234",
    accreditationStatus: "provisional",
    accreditedSince: "2024-01-10",
    aggregatorGroup: "FAST",
    state: "WA",
    applicationIds: [],
    totalLodged: 12,
    totalApproved: 8,
    totalSettled: 6,
    totalVolume: 4800000,
    defaultRate: 0.0,
    avgTurnaroundDays: 5.5,
    lastActivityAt: "2024-11-20",
    tier: "standard",
  },
];

// ─── Report Data ───────────────────────────────────────────────────────────

export interface MonthlyReport {
  month: string;
  lodgements: number;
  approvals: number;
  declines: number;
  settlements: number;
  withdrawals: number;
  volume: number;
  avgLoanSize: number;
  defaultRate: number;
}

export const monthlyReportData: MonthlyReport[] = [
  { month: "Jul 2024", lodgements: 180, approvals: 142, declines: 38, settlements: 128, withdrawals: 14, volume: 93600000, avgLoanSize: 659000, defaultRate: 1.6 },
  { month: "Aug 2024", lodgements: 200, approvals: 158, declines: 42, settlements: 144, withdrawals: 18, volume: 104100000, avgLoanSize: 723000, defaultRate: 1.2 },
  { month: "Sep 2024", lodgements: 206, approvals: 171, declines: 35, settlements: 160, withdrawals: 12, volume: 115200000, avgLoanSize: 720000, defaultRate: 1.4 },
  { month: "Oct 2024", lodgements: 204, approvals: 163, declines: 41, settlements: 150, withdrawals: 17, volume: 104000000, avgLoanSize: 693000, defaultRate: 1.1 },
  { month: "Nov 2024", lodgements: 222, approvals: 189, declines: 33, settlements: 175, withdrawals: 10, volume: 126900000, avgLoanSize: 726000, defaultRate: 0.9 },
  { month: "Dec 2024", lodgements: 230, approvals: 201, declines: 29, settlements: 184, withdrawals: 8, volume: 132100000, avgLoanSize: 718000, defaultRate: 0.8 },
];

export const tierColors: Record<BrokerProfile["tier"], string> = {
  platinum: "text-cyan-400 bg-cyan-400/10 border-cyan-400/30",
  gold: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  silver: "text-slate-300 bg-slate-300/10 border-slate-300/30",
  standard: "text-slate-500 bg-slate-500/10 border-slate-500/30",
};

export const accreditationColors: Record<BrokerProfile["accreditationStatus"], string> = {
  accredited: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  provisional: "text-amber-400 bg-amber-400/10 border-amber-400/30",
  suspended: "text-red-400 bg-red-400/10 border-red-400/30",
  expired: "text-zinc-500 bg-zinc-500/10 border-zinc-500/30",
};

export const segmentColors: Record<CustomerProfile["segment"], string> = {
  retail: "text-slate-400 bg-slate-400/10 border-slate-400/30",
  premium: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  private: "text-purple-400 bg-purple-400/10 border-purple-400/30",
};
