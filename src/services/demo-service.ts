import {
  agentDefinitions,
  agentOutputs,
  demoCase,
  expertPanels,
  recommendationResult,
  reportPreview,
  structuredResult,
  summaryResult,
} from "@/mock/political-demo"

export const getDemoCase = async () => demoCase

export const getStructuredResult = async () => structuredResult

export const getAgentDefinitions = async () => agentDefinitions

export const getAgentSteps = async () => agentOutputs

export const getExpertPanels = async () => expertPanels

export const getSummaryResult = async () => summaryResult

export const getRecommendationResult = async () => recommendationResult

export const getReportPreview = async () => reportPreview
