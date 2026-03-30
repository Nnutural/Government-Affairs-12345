import { create } from "zustand"
import {
  getAgentDefinitions,
  getAgentSteps,
  getDemoCase,
  getExpertPanels,
  getRecommendationResult,
  getReportPreview,
  getStructuredResult,
  getSummaryResult,
} from "@/services/demo-service"
import type {
  AgentDefinition,
  AgentOutput,
  DemoCase,
  DemoMode,
  FlowPage,
  FlowStatus,
  FormInput,
  RecommendationResult,
  ReportPreview,
  StructuredResult,
  SummaryResult,
  ExpertPanel,
} from "@/types/demo"

type DemoState = {
  mode: DemoMode
  currentPage: FlowPage
  flowStatus: FlowStatus
  demoCase: DemoCase | null
  formData: FormInput | null
  structuredResult: StructuredResult | null
  agentDefinitions: AgentDefinition[]
  agentOutputs: AgentOutput[]
  expertPanels: ExpertPanel[]
  summaryResult: SummaryResult | null
  recommendationResult: RecommendationResult | null
  reportPreview: ReportPreview | null
  setMode: (mode: DemoMode) => void
  setCurrentPage: (page: FlowPage) => void
  setFlowStatus: (status: FlowStatus) => void
  hydrateDemoCase: () => Promise<FormInput>
  submitForm: (formData: FormInput) => Promise<void>
  loadStructuredResult: () => Promise<void>
  loadAnalysisArtifacts: () => Promise<void>
  resetDemo: () => void
}

const emptyAnalysis = {
  structuredResult: null,
  agentDefinitions: [],
  agentOutputs: [],
  expertPanels: [],
  summaryResult: null,
  recommendationResult: null,
  reportPreview: null,
}

export const useDemoStore = create<DemoState>((set) => ({
  mode: "guided-demo",
  currentPage: "home",
  flowStatus: "idle",
  demoCase: null,
  formData: null,
  ...emptyAnalysis,
  setMode: (mode) => set({ mode, flowStatus: mode === "guided-demo" ? "guided-demo" : "idle" }),
  setCurrentPage: (page) => set({ currentPage: page }),
  setFlowStatus: (status) => set({ flowStatus: status }),
  hydrateDemoCase: async () => {
    const currentDemoCase = await getDemoCase()
    const formData = {
      title: currentDemoCase.title,
      region: currentDemoCase.region,
      time: currentDemoCase.time,
      category: currentDemoCase.category,
      description: currentDemoCase.description,
      attachments: currentDemoCase.attachments,
    }
    set({
      mode: "guided-demo",
      flowStatus: "guided-demo",
      demoCase: currentDemoCase,
      formData,
    })
    return formData
  },
  submitForm: async (formData) => {
    set({
      formData,
      flowStatus: "loading",
      currentPage: "form",
    })
  },
  loadStructuredResult: async () => {
    const result = await getStructuredResult()
    set({
      structuredResult: result,
      flowStatus: "done",
      currentPage: "preprocess",
    })
  },
  loadAnalysisArtifacts: async () => {
    const [
      definitions,
      outputs,
      panels,
      summary,
      recommendation,
      report,
    ] = await Promise.all([
      getAgentDefinitions(),
      getAgentSteps(),
      getExpertPanels(),
      getSummaryResult(),
      getRecommendationResult(),
      getReportPreview(),
    ])
    set({
      agentDefinitions: definitions,
      agentOutputs: outputs,
      expertPanels: panels,
      summaryResult: summary,
      recommendationResult: recommendation,
      reportPreview: report,
    })
  },
  resetDemo: () =>
    set({
      mode: "guided-demo",
      currentPage: "home",
      flowStatus: "idle",
      demoCase: null,
      formData: null,
      ...emptyAnalysis,
    }),
}))
