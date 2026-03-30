export type DemoMode = "manual" | "guided-demo"

export type FlowPage =
  | "home"
  | "form"
  | "preprocess"
  | "agents"
  | "summary"
  | "recommendation"
  | "report"

export type FlowStatus = "idle" | "guided-demo" | "loading" | "done" | "expanded"

export type AgentStatus = "waiting" | "running" | "done"

export type DemoCase = {
  id: string
  title: string
  region: string
  time: string
  category: string
  description: string
  attachments: string[]
  expectedGoals: string[]
}

export type FormInput = {
  title: string
  region: string
  time: string
  category: string
  description: string
  attachments: string[]
}

export type StructuredResult = {
  coreDemand: string
  matterType: string
  timeline: string[]
  conflictPoint: string
  subjects: string[]
  initialClassification: string
  complexity: string
  needDeepAnalysis: boolean
}

export type AgentDefinition = {
  id: string
  name: string
  description: string
}

export type AgentOutput = {
  agentId: string
  summary: string
  details: string[]
  status: AgentStatus
  order: number
}

export type ExpertPanel = {
  role: string
  perspective: string
}

export type PolicyDiff = {
  title: string
  oldPolicy: string
  newPolicy: string
  impact: string
}

export type SimilarCase = {
  title: string
  verdict: string
  takeaway: string
}

export type SummaryResult = {
  caseType: string
  complexity: string
  urgency: string
  policyDiffs: PolicyDiff[]
  similarCases: SimilarCase[]
  riskLevel: string
  costLevel: string
  recommendedPath: string
  oneLineSummary: string
}

export type RecommendationResult = {
  officialConclusion: string
  reasonChain: string[]
  nextSteps: string[]
  assistantQA: Array<{
    question: string
    answer: string
  }>
}

export type ReportPreview = {
  analysisSummary: string[]
  policyChartData: Array<{
    name: string
    value: number
  }>
  citizenExplanation: string
  coordinationSuggestion: string[]
  reportCards: Array<{
    title: string
    body: string
  }>
}
