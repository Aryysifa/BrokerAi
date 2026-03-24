// ─── Portfolio Risk Metrics ────────────────────────────────────────────────

export interface PortfolioRiskSnapshot {
  asAt: string;
  totalEAD: number;
  weightedPD: number;
  weightedLGD: number;
  expectedLoss: number;
  unexpectedLoss: number;
  elRate: number;
  capitalRequirement: number;
  portfolioCount: number;
  activeCount: number;
  defaultTarget: number;
  currentDefaultRate: number;
}

export const portfolioSnapshot: PortfolioRiskSnapshot = {
  asAt: "2024-12-05",
  totalEAD: 4930000,
  weightedPD: 0.043,
  weightedLGD: 0.38,
  expectedLoss: 80417,
  unexpectedLoss: 212000,
  elRate: 0.0163,
  capitalRequirement: 394400,
  portfolioCount: 48291,
  activeCount: 6,
  defaultTarget: 0.02,
  currentDefaultRate: 0.014,
};

// ─── LVR Concentration ─────────────────────────────────────────────────────

export interface LVRBucket {
  label: string;
  range: string;
  count: number;
  volume: number;
  avgPD: number;
  color: string;
}

export const lvrBuckets: LVRBucket[] = [
  { label: "<60%", range: "Below 60%", count: 8240, volume: 3200000000, avgPD: 0.008, color: "#10b981" },
  { label: "60–70%", range: "60–70%", count: 12100, volume: 8900000000, avgPD: 0.014, color: "#34d399" },
  { label: "70–80%", range: "70–80%", count: 16800, volume: 14200000000, avgPD: 0.021, color: "#f59e0b" },
  { label: "80–85%", range: "80–85%", count: 7200, volume: 6800000000, avgPD: 0.038, color: "#f97316" },
  { label: "85–90%", range: "85–90%", count: 3100, volume: 3100000000, avgPD: 0.067, color: "#ef4444" },
  { label: ">90%", range: "Above 90%", count: 851, volume: 920000000, avgPD: 0.142, color: "#dc2626" },
];

// ─── Geographic Concentration ──────────────────────────────────────────────

export interface GeoConcentration {
  state: string;
  count: number;
  volume: number;
  share: number;
  avgLVR: number;
  avgPD: number;
  defaultRate: number;
}

export const geoConcentration: GeoConcentration[] = [
  { state: "NSW", count: 18400, volume: 16200000000, share: 38.1, avgLVR: 74.2, avgPD: 0.028, defaultRate: 1.1 },
  { state: "VIC", count: 13200, volume: 11400000000, share: 27.3, avgLVR: 76.8, avgPD: 0.031, defaultRate: 1.4 },
  { state: "QLD", count: 7800, volume: 6200000000, share: 16.2, avgLVR: 73.1, avgPD: 0.026, defaultRate: 1.0 },
  { state: "WA", count: 4900, volume: 4100000000, share: 10.2, avgLVR: 78.4, avgPD: 0.044, defaultRate: 2.1 },
  { state: "SA", count: 2600, volume: 2000000000, share: 5.4, avgLVR: 72.9, avgPD: 0.024, defaultRate: 0.9 },
  { state: "Other", count: 1391, volume: 1020000000, share: 2.8, avgLVR: 71.2, avgPD: 0.021, defaultRate: 0.8 },
];

// ─── Top Risk Exposures ────────────────────────────────────────────────────

export interface RiskExposure {
  appId: string;
  applicantName: string;
  ead: number;
  pd: number;
  lgd: number;
  el: number;
  lvr: number;
  riskFlag?: string;
}

export const topRiskExposures: RiskExposure[] = [
  { appId: "APP-2024-002", applicantName: "James Thornton", ead: 1200000, pd: 0.048, lgd: 0.42, el: 24192, lvr: 85.7, riskFlag: "High DTI · Investment" },
  { appId: "APP-2024-005", applicantName: "Chen Wei", ead: 920000, pd: 0.031, lgd: 0.38, el: 10823, lvr: 80.0 },
  { appId: "APP-2024-008", applicantName: "Marcus O'Brien", ead: 870000, pd: 0.029, lgd: 0.36, el: 9079, lvr: 78.2 },
  { appId: "APP-2024-001", applicantName: "Sarah Mitchell", ead: 650000, pd: 0.021, lgd: 0.35, el: 4778, lvr: 79.3 },
  { appId: "APP-2024-006", applicantName: "Emma Blackwood", ead: 750000, pd: 0.067, lgd: 0.44, el: 22110, lvr: 78.9, riskFlag: "Self-employed · Income variability" },
];

// ─── Stress Test Scenarios ─────────────────────────────────────────────────

export interface StressScenario {
  id: string;
  name: string;
  description: string;
  type: "rate" | "property" | "unemployment" | "combined";
  severity: "mild" | "moderate" | "severe";
  assumptions: { label: string; value: string }[];
  results: {
    pdUplift: number;
    portfolioPDStressed: number;
    expectedLossStressed: number;
    portfolioInStress: number;
    capitalShortfall: number;
    avgRepaymentIncrease: number;
    projectedDefaults: number;
  };
}

export const stressScenarios: StressScenario[] = [
  {
    id: "STRESS-001",
    name: "Rate Rise +2%",
    description: "Cash rate increases 200bps from current 4.35% to 6.35%",
    type: "rate",
    severity: "mild",
    assumptions: [
      { label: "Cash Rate", value: "4.35% → 6.35%" },
      { label: "Assessment Rate", value: "7.35% → 9.35%" },
      { label: "Avg Variable Rate", value: "6.5% → 8.5%" },
      { label: "Property Values", value: "Unchanged" },
    ],
    results: {
      pdUplift: 0.012,
      portfolioPDStressed: 0.055,
      expectedLossStressed: 103000,
      portfolioInStress: 18.4,
      capitalShortfall: 0,
      avgRepaymentIncrease: 14.2,
      projectedDefaults: 28,
    },
  },
  {
    id: "STRESS-002",
    name: "Rate Rise +4%",
    description: "Severe rate shock — cash rate to 8.35%, 2008-level stress",
    type: "rate",
    severity: "severe",
    assumptions: [
      { label: "Cash Rate", value: "4.35% → 8.35%" },
      { label: "Assessment Rate", value: "7.35% → 11.35%" },
      { label: "Avg Variable Rate", value: "6.5% → 10.5%" },
      { label: "Property Values", value: "-5% (correlated decline)" },
    ],
    results: {
      pdUplift: 0.031,
      portfolioPDStressed: 0.074,
      expectedLossStressed: 138800,
      portfolioInStress: 34.7,
      capitalShortfall: 42000,
      avgRepaymentIncrease: 29.8,
      projectedDefaults: 61,
    },
  },
  {
    id: "STRESS-003",
    name: "Property Decline -20%",
    description: "National median property value falls 20% — GFC-style correction",
    type: "property",
    severity: "moderate",
    assumptions: [
      { label: "Property Value Change", value: "-20%" },
      { label: "LVR Impact", value: "+25% average uplift" },
      { label: "Loans >90% LVR post-shock", value: "~22% of portfolio" },
      { label: "Interest Rates", value: "Unchanged" },
    ],
    results: {
      pdUplift: 0.018,
      portfolioPDStressed: 0.061,
      expectedLossStressed: 121500,
      portfolioInStress: 22.1,
      capitalShortfall: 0,
      avgRepaymentIncrease: 0,
      projectedDefaults: 41,
    },
  },
  {
    id: "STRESS-004",
    name: "Unemployment +3%",
    description: "Unemployment rate rises from 4.1% to 7.1% — COVID-level shock",
    type: "unemployment",
    severity: "moderate",
    assumptions: [
      { label: "Unemployment Change", value: "4.1% → 7.1%" },
      { label: "Income Impairment", value: "~8% of borrowers" },
      { label: "Property Values", value: "-8% correlated" },
      { label: "Interest Rates", value: "Unchanged" },
    ],
    results: {
      pdUplift: 0.022,
      portfolioPDStressed: 0.065,
      expectedLossStressed: 118000,
      portfolioInStress: 26.3,
      capitalShortfall: 0,
      avgRepaymentIncrease: 0,
      projectedDefaults: 48,
    },
  },
  {
    id: "STRESS-005",
    name: "Combined Severe Shock",
    description: "Rate +3% + property -15% + unemployment +2% simultaneously",
    type: "combined",
    severity: "severe",
    assumptions: [
      { label: "Cash Rate", value: "+300bps" },
      { label: "Property Values", value: "-15%" },
      { label: "Unemployment", value: "+2%" },
      { label: "Scenario Type", value: "Simultaneous shocks" },
    ],
    results: {
      pdUplift: 0.058,
      portfolioPDStressed: 0.101,
      expectedLossStressed: 189200,
      portfolioInStress: 48.9,
      capitalShortfall: 87000,
      avgRepaymentIncrease: 22.4,
      projectedDefaults: 94,
    },
  },
];

// ─── APG 223 Compliance Items ──────────────────────────────────────────────

export interface APG223Check {
  id: string;
  section: string;
  sectionTitle: string;
  requirement: string;
  metric: string;
  threshold: string;
  currentValue: string;
  status: "compliant" | "watch" | "breach" | "na";
  detail: string;
  lastAssessed: string;
}

export const apg223Checks: APG223Check[] = [
  {
    id: "APG-01",
    section: "§18–19",
    sectionTitle: "Serviceability Assessment",
    requirement: "Interest rate buffer of at least 3% above loan rate for serviceability assessment",
    metric: "Assessment Rate Buffer",
    threshold: "≥ 3.0% above actual rate",
    currentValue: "3.0% buffer applied",
    status: "compliant",
    detail: "All new originations assessed at actual rate + 300bps. Floor rate of 5.5% applied where sum is below floor.",
    lastAssessed: "2024-12-01",
  },
  {
    id: "APG-02",
    section: "§20",
    sectionTitle: "Serviceability Assessment",
    requirement: "Minimum assessment floor rate (where buffer + actual rate falls below floor)",
    metric: "Floor Assessment Rate",
    threshold: "≥ 5.5%",
    currentValue: "5.5% floor applied",
    status: "compliant",
    detail: "Current market rates are above floor. All assessments use actual rate + 3% buffer.",
    lastAssessed: "2024-12-01",
  },
  {
    id: "APG-03",
    section: "§25–26",
    sectionTitle: "Income Verification",
    requirement: "Reasonable steps to verify income and living expenses. HEM as floor for living expenses.",
    metric: "HEM Compliance Rate",
    threshold: "100% of applications",
    currentValue: "97.3%",
    status: "watch",
    detail: "2.7% of applications in Nov cohort used declared expenses below HEM benchmark. Under review.",
    lastAssessed: "2024-12-03",
  },
  {
    id: "APG-04",
    section: "§28",
    sectionTitle: "Debt-to-Income",
    requirement: "Monitor and report on proportion of lending at high DTI (≥6x income)",
    metric: "High DTI Loans (≥6x)",
    threshold: "< 15% of new flows",
    currentValue: "8.2%",
    status: "compliant",
    detail: "8.2% of Dec originations at DTI ≥6x. Well within APRA's 15% supervisory benchmark.",
    lastAssessed: "2024-12-05",
  },
  {
    id: "APG-05",
    section: "§30",
    sectionTitle: "LVR Concentration",
    requirement: "Manage concentration of high-LVR lending. Monitor LVR >80% and >90% portfolios.",
    metric: "LVR >90% share of portfolio",
    threshold: "< 10% recommended",
    currentValue: "1.8%",
    status: "compliant",
    detail: "1.8% of active portfolio above 90% LVR. LMI obtained for all loans >80% LVR.",
    lastAssessed: "2024-12-05",
  },
  {
    id: "APG-06",
    section: "§31",
    sectionTitle: "LVR Concentration",
    requirement: "Monitor interest-only lending proportion and manage risks.",
    metric: "Interest-Only Loan Share",
    threshold: "< 30% of new flows (APRA guidance)",
    currentValue: "11.4%",
    status: "compliant",
    detail: "IO lending at 11.4% of Dec flows, within tolerance. Monitored monthly.",
    lastAssessed: "2024-12-05",
  },
  {
    id: "APG-07",
    section: "§35–37",
    sectionTitle: "Stress Testing",
    requirement: "Regular stress testing of mortgage portfolio under adverse economic scenarios.",
    metric: "Stress Test Frequency",
    threshold: "At minimum quarterly",
    currentValue: "Monthly (exceeded)",
    status: "compliant",
    detail: "Automated stress scenarios run monthly: +2% rate, +4% rate, -20% property, unemployment +3%.",
    lastAssessed: "2024-12-01",
  },
  {
    id: "APG-08",
    section: "§40",
    sectionTitle: "Geographic Concentration",
    requirement: "Monitor geographic concentration risk and set appropriate limits.",
    metric: "Single State Concentration",
    threshold: "No state > 40% of portfolio",
    currentValue: "NSW: 38.1%",
    status: "watch",
    detail: "NSW at 38.1% — approaching internal limit of 40%. Growth in NSW pipeline elevated. Under monitoring.",
    lastAssessed: "2024-12-04",
  },
  {
    id: "APG-09",
    section: "§42",
    sectionTitle: "Valuation Standards",
    requirement: "Independent property valuations for loans above threshold. Desktop valuations only below threshold.",
    metric: "Independent Valuation Rate (>$750k)",
    threshold: "100% of loans >$750k",
    currentValue: "100%",
    status: "compliant",
    detail: "All loans above $750,000 receiving full independent valuation. Desktop valuation for below threshold.",
    lastAssessed: "2024-12-01",
  },
  {
    id: "APG-10",
    section: "§45–46",
    sectionTitle: "Responsible Lending",
    requirement: "Not unsuitable: loan must meet borrower objectives, not cause substantial hardship.",
    metric: "Responsible Lending Assessment Rate",
    threshold: "100% of applications",
    currentValue: "100%",
    status: "compliant",
    detail: "AI engine generates suitability assessment on every application. Explainable reasoning documented.",
    lastAssessed: "2024-12-05",
  },
  {
    id: "APG-11",
    section: "§50",
    sectionTitle: "Serviceability — Self-Employed",
    requirement: "Enhanced income verification for self-employed: 2 years financials, BAS, tax returns.",
    metric: "SE Income Verification Compliance",
    threshold: "100% of SE applications",
    currentValue: "94.1%",
    status: "watch",
    detail: "5.9% of self-employed applications in queue have incomplete income verification. Conditions issued.",
    lastAssessed: "2024-12-04",
  },
  {
    id: "APG-12",
    section: "§55",
    sectionTitle: "Arrears & Impairment",
    requirement: "Maintain and report arrears data. 90+ day arrears trigger specific provisioning.",
    metric: "90+ Day Arrears Rate",
    threshold: "Target < 0.5%",
    currentValue: "0.21%",
    status: "compliant",
    detail: "90+ day arrears at 0.21%, well within target. Provisioning applied on 11 accounts.",
    lastAssessed: "2024-12-01",
  },
];

// ─── Document Fraud Intelligence ───────────────────────────────────────────

export type FraudRiskLevel = "clear" | "low" | "medium" | "high" | "flagged";

export interface DocumentFraudCheck {
  appId: string;
  applicantName: string;
  submittedAt: string;
  overallFraudScore: number;
  riskLevel: FraudRiskLevel;
  documents: DocumentVerification[];
  aiSummary: string;
  reviewedBy?: string;
  reviewedAt?: string;
  outcome?: "cleared" | "referred_to_compliance" | "referred_to_police" | "pending";
}

export interface DocumentVerification {
  docType: string;
  fileName: string;
  fraudScore: number;
  riskLevel: FraudRiskLevel;
  checks: FraudCheckResult[];
}

export interface FraudCheckResult {
  check: string;
  result: "pass" | "fail" | "warning" | "na";
  detail: string;
}

export const fraudChecks: DocumentFraudCheck[] = [
  {
    appId: "APP-2024-004",
    applicantName: "Michael Kowalski",
    submittedAt: "2024-11-28",
    overallFraudScore: 81,
    riskLevel: "high",
    aiSummary: "Multiple high-confidence fraud indicators detected. Payslips show metadata inconsistencies consistent with document fabrication. Declared income of $72,000 p.a. is inconsistent with bank statement credit patterns (avg monthly credits: $3,840 = ~$46,000 p.a. implied). Employer ABN does not match registered business name. Referred to compliance.",
    outcome: "referred_to_compliance",
    documents: [
      {
        docType: "Payslip",
        fileName: "payslip_nov2024.pdf",
        fraudScore: 88,
        riskLevel: "high",
        checks: [
          { check: "Metadata Integrity", result: "fail", detail: "PDF creation date (2024-11-30) post-dates pay period end date (2024-11-28). Document likely recreated after period end." },
          { check: "Font Consistency", result: "fail", detail: "Mixed font families detected within single document — Calibri and Arial in same text block. Indicative of copy-paste fabrication." },
          { check: "Employer ABN Verification", result: "fail", detail: "ABN 51 234 567 890 does not match declared employer 'WA Construction Ltd'. Registered holder: 'West Coast Drywall Pty Ltd'." },
          { check: "Income Consistency", result: "fail", detail: "Declared gross income ($72k p.a.) inconsistent with bank statement deposit pattern ($3,840/month avg = $46k p.a. implied)." },
          { check: "Digital Signature", result: "warning", detail: "No digital signature present. Cannot verify document has not been modified post-creation." },
        ],
      },
      {
        docType: "Bank Statement",
        fileName: "bankstatement_3months.pdf",
        fraudScore: 42,
        riskLevel: "medium",
        checks: [
          { check: "Statement Continuity", result: "warning", detail: "Balance carried forward on page 2 does not match closing balance on page 1. Possible page substitution." },
          { check: "Transaction Pattern Analysis", result: "warning", detail: "No payroll credit matching declared employer detected in 3-month period. Credits labelled 'transfer' only." },
          { check: "Institution Verification", result: "pass", detail: "Bank header, BSB and account format verified as genuine Commonwealth Bank format." },
          { check: "Metadata Integrity", result: "pass", detail: "PDF metadata consistent. Document appears unmodified." },
        ],
      },
    ],
  },
  {
    appId: "APP-2024-002",
    applicantName: "James Thornton",
    submittedAt: "2024-12-03",
    overallFraudScore: 18,
    riskLevel: "low",
    aiSummary: "Documents appear authentic. Minor flag on rental income — lease agreement missing property manager signature, however this is common in private arrangements. No evidence of fabrication. Recommend standard verification of rental income through ATO data matching.",
    outcome: "cleared",
    documents: [
      {
        docType: "Tax Return",
        fileName: "tax_return_2023.pdf",
        fraudScore: 12,
        riskLevel: "clear",
        checks: [
          { check: "ATO Format Verification", result: "pass", detail: "Document format matches ATO tax return format FY2023. TFN partially masked as expected." },
          { check: "Income Consistency", result: "pass", detail: "Business income declared on tax return consistent with BAS statements provided." },
          { check: "Metadata Integrity", result: "pass", detail: "Document metadata consistent with ATO generation systems." },
          { check: "Digital Signature", result: "pass", detail: "Tax agent digital signature present and valid." },
        ],
      },
      {
        docType: "Lease Agreement",
        fileName: "lease_agreement.pdf",
        fraudScore: 31,
        riskLevel: "low",
        checks: [
          { check: "Document Structure", result: "pass", detail: "Standard residential lease format. Dates consistent." },
          { check: "Signature Verification", result: "warning", detail: "Property manager/agent signature absent. Private arrangement — not necessarily fraudulent." },
          { check: "Rental Amount Consistency", result: "pass", detail: "Declared rental income ($2,800/month) consistent with comparable properties in Melbourne CBD." },
        ],
      },
    ],
  },
  {
    appId: "APP-2024-006",
    applicantName: "Emma Blackwood",
    submittedAt: "2024-12-02",
    overallFraudScore: 34,
    riskLevel: "medium",
    aiSummary: "Self-employed application with moderate risk indicators. BAS statements show 18% income variation year-on-year — within normal bounds for a legal practice but warrants review. Tax agent ABN verified and active. No evidence of document fabrication, however income verification incomplete pending receipt of 2023 tax return.",
    outcome: "pending",
    documents: [
      {
        docType: "BAS Statement",
        fileName: "BAS_Q4_2024.pdf",
        fraudScore: 29,
        riskLevel: "low",
        checks: [
          { check: "ATO Format Verification", result: "pass", detail: "BAS format matches ATO Activity Statement format. Business registration verified." },
          { check: "ABN Verification", result: "pass", detail: "ABN 77 345 678 123 verified as active. Registered: Blackwood Legal Pty Ltd (matches declared employer)." },
          { check: "Income Consistency", result: "warning", detail: "Q4 2024 revenue 18% below Q4 2023. Seasonal variation flagged — requires explanation from applicant." },
          { check: "GST Consistency", result: "pass", detail: "GST calculations consistent across all periods reviewed." },
        ],
      },
    ],
  },
  {
    appId: "APP-2024-001",
    applicantName: "Sarah Mitchell",
    submittedAt: "2024-12-01",
    overallFraudScore: 4,
    riskLevel: "clear",
    aiSummary: "All documents verified. Payslips consistent with declared employer (Deloitte Australia — verified via ABN). Income matches bank statement credit pattern precisely. No fraud indicators detected.",
    outcome: "cleared",
    documents: [
      {
        docType: "Payslip",
        fileName: "payslip_x2.pdf",
        fraudScore: 4,
        riskLevel: "clear",
        checks: [
          { check: "Metadata Integrity", result: "pass", detail: "PDF metadata consistent. Payroll system signature detected." },
          { check: "Employer ABN Verification", result: "pass", detail: "ABN matches Deloitte Australia Pty Ltd. Active and registered." },
          { check: "Income Consistency", result: "pass", detail: "Gross income on payslip ($12,083/month) consistent with declared annual income ($145,000)." },
          { check: "Bank Statement Match", result: "pass", detail: "Payroll credit of $9,621 (net) appears on bank statement on matching pay date." },
          { check: "Font Consistency", result: "pass", detail: "Uniform font and formatting throughout document." },
        ],
      },
    ],
  },
];

export const fraudRiskColors: Record<FraudRiskLevel, string> = {
  clear: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  low: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  medium: "text-amber-400 bg-amber-400/10 border-amber-400/30",
  high: "text-red-400 bg-red-400/10 border-red-400/30",
  flagged: "text-red-500 bg-red-500/15 border-red-500/40",
};

export const fraudOutcomeColors: Record<string, string> = {
  cleared: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  referred_to_compliance: "text-amber-400 bg-amber-400/10 border-amber-400/30",
  referred_to_police: "text-red-400 bg-red-400/10 border-red-400/30",
  pending: "text-blue-400 bg-blue-400/10 border-blue-400/30",
};

// ─── Learning Outcome Feed ─────────────────────────────────────────────────

export type OutcomeType = "default" | "arrears_30" | "arrears_90" | "cure" | "prepayment" | "settled" | "model_update";

export interface LoanOutcomeEvent {
  id: string;
  appId: string;
  applicantName: string;
  outcomeType: OutcomeType;
  occurredAt: string;
  detail: string;
  modelImpact?: string;
  featureAdjusted?: string;
  previousWeight?: number;
  newWeight?: number;
  confidence?: number;
}

export const loanOutcomeFeed: LoanOutcomeEvent[] = [
  {
    id: "OUT-001",
    appId: "APP-2023-441",
    applicantName: "Thomas Burke",
    outcomeType: "default",
    occurredAt: "2024-12-04T09:00:00",
    detail: "Loan entered default at month 14. Applicant PAYG, DTI 51%, LVR 88.4%, credit score 634 at origination.",
    modelImpact: "Default in high-DTI + high-LVR cohort. Model weight on DTI × LVR interaction term increased.",
    featureAdjusted: "DTI × LVR interaction",
    previousWeight: 0.142,
    newWeight: 0.168,
    confidence: 91,
  },
  {
    id: "OUT-002",
    appId: "APP-2023-318",
    applicantName: "Wei Zhang",
    outcomeType: "arrears_90",
    occurredAt: "2024-12-03T11:30:00",
    detail: "90+ day arrears. Contractor, 11 months ABN history at origination. Income declined after first contract renewal.",
    modelImpact: "Reinforces minimum ABN tenure for contractors. Minimum threshold raised from 12 → 18 months.",
    featureAdjusted: "Contractor ABN tenure minimum",
    previousWeight: 12,
    newWeight: 18,
    confidence: 86,
  },
  {
    id: "OUT-003",
    appId: "APP-2023-502",
    applicantName: "Jessica Patel",
    outcomeType: "prepayment",
    occurredAt: "2024-12-02T14:00:00",
    detail: "Loan prepaid in full at month 18. Borrower profile: credit score 812, DTI 28%, LVR 62%. No arrears history.",
    modelImpact: "Strong borrower in low-LVR, low-DTI cohort confirms as low-risk. Model confidence in this segment increased.",
    featureAdjusted: "Low-risk segment approval threshold",
    previousWeight: 0.024,
    newWeight: 0.019,
    confidence: 94,
  },
  {
    id: "OUT-004",
    appId: "APP-2023-187",
    applicantName: "Darren Moss",
    outcomeType: "cure",
    occurredAt: "2024-12-01T09:00:00",
    detail: "Previously in 30-day arrears, now cured. Employed, temporary income disruption (redundancy + reemployment within 2 months).",
    modelImpact: "Short-term unemployment followed by reemployment shows resilience. Impact on PD model for PAYG borrowers with stable employment history minimal.",
    confidence: 72,
  },
  {
    id: "OUT-005",
    appId: "APP-2023-620",
    applicantName: "Monica Haddad",
    outcomeType: "default",
    occurredAt: "2024-11-30T10:00:00",
    detail: "Default at month 9. Self-employed, income variation >30% year-on-year. LVR 84.2%.",
    modelImpact: "High income variability in self-employed cohort predictive of early default. Income variability feature weight increased.",
    featureAdjusted: "Self-employed income variability flag",
    previousWeight: 0.089,
    newWeight: 0.124,
    confidence: 88,
  },
  {
    id: "OUT-006",
    appId: "SYSTEM",
    applicantName: "System",
    outcomeType: "model_update",
    occurredAt: "2024-12-01T00:00:00",
    detail: "Monthly model retrain completed. Training set: 48,291 loans. 14 feature weights updated. Validation AUC: 0.942 (↑ from 0.938). Out-of-sample Gini: 0.884.",
    modelImpact: "Model retrained on December 1. Key improvements: contractor segment, high-LVR investment loans, self-employed income variability.",
    confidence: 94,
  },
];

export const outcomeTypeConfig: Record<OutcomeType, { label: string; color: string; bg: string }> = {
  default: { label: "Default", color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
  arrears_30: { label: "30-Day Arrears", color: "#f97316", bg: "rgba(249,115,22,0.1)" },
  arrears_90: { label: "90-Day Arrears", color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
  cure: { label: "Arrears Cured", color: "#10b981", bg: "rgba(16,185,129,0.1)" },
  prepayment: { label: "Prepayment", color: "#06b6d4", bg: "rgba(6,182,212,0.1)" },
  settled: { label: "Settled", color: "#8b5cf6", bg: "rgba(139,92,246,0.1)" },
  model_update: { label: "Model Update", color: "#3b82f6", bg: "rgba(59,130,246,0.1)" },
};
