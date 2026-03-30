import type {
  AgentDefinition,
  AgentOutput,
  DemoCase,
  ExpertPanel,
  RecommendationResult,
  ReportPreview,
  StructuredResult,
  SummaryResult,
} from "@/types/demo"

export const demoCase: DemoCase = {
  id: "case-001",
  title: "老旧小区加装电梯补贴与既有购房政策衔接争议",
  region: "海州区",
  time: "2026-03-15",
  category: "住房保障与社区治理",
  description:
    "本人父母居住在老旧小区六楼，近期小区正在推进加装电梯，同时街道宣传新的适老化补贴政策。我们咨询后被告知，因住房最初购买时已享受过历史性福利政策，当前新补贴可能无法直接叠加。家中老人行动不便，希望明确是否完全不能适用新政策，若不能，是否存在替代申请路径。",
  attachments: ["购房凭证.pdf", "社区通知截图.png", "街道宣传单.jpg"],
  expectedGoals: [
    "确认新政策是否适用",
    "理解不能直接适用的原因",
    "获得可执行的后续处理路径",
  ],
}

export const structuredResult: StructuredResult = {
  coreDemand: "核验新出台适老化补贴政策是否可适用于既往享受福利性政策住房的加装电梯事项。",
  matterType: "政策适用边界争议",
  timeline: [
    "历史阶段：房屋购买时已享受福利性政策",
    "当前阶段：小区推进既有住宅加装电梯",
    "近期阶段：街道宣传新的适老化补贴",
  ],
  conflictPoint: "既往政策优惠与新补贴之间是否允许叠加，以及街道解释口径是否充分。",
  subjects: ["市民家庭", "街道办", "住建部门", "社区居委会"],
  initialClassification: "复杂民生诉求，需联合政策核验与案例参考",
  complexity: "高",
  needDeepAnalysis: true,
}

export const agentDefinitions: AgentDefinition[] = [
  {
    id: "orchestrator",
    name: "编排 Agent",
    description: "负责任务拆解、流程调度与结论收束。",
  },
  {
    id: "parser",
    name: "诉求解析 Agent",
    description: "抽取核心诉求、争议焦点与涉及主体。",
  },
  {
    id: "policy",
    name: "政策法规检索 Agent",
    description: "核对新旧政策适用条件与排除条款。",
  },
  {
    id: "case",
    name: "历史案例分析 Agent",
    description: "查找相似处置案例并提炼参考路径。",
  },
  {
    id: "risk",
    name: "风险识别 Agent",
    description: "识别热线边界、争议风险与解释风险。",
  },
  {
    id: "cost",
    name: "成本与社会影响评估 Agent",
    description: "评估直接支持、替代方案与社会影响。",
  },
  {
    id: "plan",
    name: "方案生成 Agent",
    description: "汇总多方分析，生成面向市民的建议路径。",
  },
]

export const agentOutputs: AgentOutput[] = [
  {
    agentId: "orchestrator",
    summary: "已判定本事项属于“政策适用边界 + 民生解释”复合型诉求，需要联合核验。",
    details: [
      "启动政策、案例、风险、成本四路并行分析。",
      "输出口径要求保持正式、稳健、可解释。",
    ],
    status: "waiting",
    order: 1,
  },
  {
    agentId: "parser",
    summary: "诉求核心并非单纯申请补贴，而是要求解释“为何不能直接享受”。",
    details: [
      "争议焦点是叠加适用条件。",
      "市民预期包含替代路径建议。",
    ],
    status: "waiting",
    order: 2,
  },
  {
    agentId: "policy",
    summary: "新补贴政策对已享受特定历史福利性政策住房设有限制条款，需结合地方细则核验。",
    details: [
      "不能直接认定“完全不可享受”，应区分主补贴与辅助支持。",
      "建议输出“需复核”提示，避免替代行政裁定。",
    ],
    status: "waiting",
    order: 3,
  },
  {
    agentId: "case",
    summary: "相似案例多采用“补贴不叠加 + 提供替代便利措施”路径进行解释和协调。",
    details: [
      "历史案例更强调解释义务和后续申报指引。",
      "对群众关切的重点在于是否存在补充性支持。",
    ],
    status: "waiting",
    order: 4,
  },
  {
    agentId: "risk",
    summary: "若直接以系统口径给出“可以/不可以”结论，存在热线越权解释风险。",
    details: [
      "必须保留“以主管部门核验为准”的边界提示。",
      "需提醒信息完整性不足可能影响适用判断。",
    ],
    status: "waiting",
    order: 5,
  },
  {
    agentId: "cost",
    summary: "从社会影响看，直接否定会加剧不满，应提供替代服务建议与沟通路径。",
    details: [
      "推荐协助对接街道、社区与住建窗口。",
      "建议增加适老化便利措施说明。",
    ],
    status: "waiting",
    order: 6,
  },
  {
    agentId: "plan",
    summary: "综合建议为“暂不直接认定享受新补贴，但可转入补充核验与替代支持路径”。",
    details: [
      "形成正式结论、依据链和后续步骤。",
      "同步生成市民说明稿与协调建议单。",
    ],
    status: "waiting",
    order: 7,
  },
]

export const expertPanels: ExpertPanel[] = [
  {
    role: "市民诉求视角",
    perspective: "重点关注老人出行困难是否得到现实解决，以及为何会被告知不能直接适用新政策。",
  },
  {
    role: "政策执行视角",
    perspective: "重点核查新旧政策叠加条件与地方实施细则，避免热线替代审批裁定。",
  },
  {
    role: "中立评审视角",
    perspective: "重点平衡群众感受、行政边界与社会影响，形成可接受的解释路径。",
  },
]

export const summaryResult: SummaryResult = {
  caseType: "住房保障与社区治理",
  complexity: "高",
  urgency: "中",
  oneLineSummary:
    "系统分析认为，该诉求属于新旧政策适用边界争议，当前更适合输出“需复核的解释性建议”，而非直接给出审批性结论。",
  policyDiffs: [
    {
      title: "适老化补贴对象条件",
      oldPolicy: "聚焦一般住宅改造支持，不涉及叠加解释。",
      newPolicy: "新增更明确的适老化支持，但对既有福利性政策房源存在限制性说明。",
      impact: "需要核验是否满足排除条款或是否可转入替代支持。",
    },
    {
      title: "加装电梯支持口径",
      oldPolicy: "以社区改造和居民协商为主。",
      newPolicy: "更强调老年群体便利性与综合治理协同。",
      impact: "可作为解释与协调依据，但不直接等于补贴可叠加。",
    },
  ],
  similarCases: [
    {
      title: "既往福利房源适老化补助咨询案",
      verdict: "主补贴未直接适用，转由社区提供替代便利措施。",
      takeaway: "解释义务与替代路径提示比“简单否定”更关键。",
    },
    {
      title: "老旧小区电梯改造协调案",
      verdict: "通过住建窗口核验后，补充获得局部辅助支持。",
      takeaway: "存在“部分支持 + 专项核验”的中间路径。",
    },
  ],
  riskLevel: "中高",
  costLevel: "中",
  recommendedPath:
    "先由主管窗口核验政策适用，再同步提供社区协调与适老化便利替代方案。",
}

export const recommendationResult: RecommendationResult = {
  officialConclusion:
    "系统分析认为，您反映的事项涉及新旧政策适用边界，目前不宜直接认定可按新政策办理。建议由主管部门结合房屋性质、既往政策享受情况及地方实施细则进一步核验后，明确是否具备适用条件。",
  reasonChain: [
    "现有材料显示该住房曾享受历史性福利政策，可能触发新补贴政策中的限制条款。",
    "加装电梯与适老化便利支持存在关联，但并不当然意味着补贴资格可直接叠加。",
    "为避免热线解释口径超越审批边界，建议采取“政策核验 + 替代路径说明”方式答复。",
  ],
  nextSteps: [
    "携带房屋购置依据与社区通知材料，向住建或街道指定窗口发起政策适用核验。",
    "同步咨询社区是否可申请其他适老化便利支持或协调性帮扶措施。",
    "如对口径仍有疑问，可要求相关单位出具更完整的书面解释说明。",
  ],
  assistantQA: [
    {
      question: "为什么不能直接按新政策办？",
      answer: "因为系统识别到您住房可能涉及既往福利性政策，是否可叠加适用需由主管部门按细则核验，热线和演示系统不直接替代裁定。",
    },
    {
      question: "是不是完全不能享受新政策？",
      answer: "不宜直接得出“完全不能”的结论，更稳妥的表达是“需核验是否满足限制条款，同时可关注是否存在替代支持路径”。",
    },
    {
      question: "12345 能帮到哪一步？",
      answer: "12345 更适合帮助您梳理材料、转交咨询、督促解释和协调沟通，而不是直接作出审批决定。",
    },
  ],
}

export const reportPreview: ReportPreview = {
  analysisSummary: [
    "诉求属于复杂民生事项，涉及政策叠加边界。",
    "多智能体分析后一致建议采用“解释 + 核验 + 替代支持”路径。",
    "输出需强调辅助分析、需复核与行政边界。",
  ],
  policyChartData: [
    { name: "政策依据匹配度", value: 82 },
    { name: "案例参考充分度", value: 75 },
    { name: "风险提示必要性", value: 91 },
    { name: "替代路径可行性", value: 68 },
  ],
  citizenExplanation:
    "根据当前掌握信息，您反映的问题主要集中在新旧政策是否可以叠加适用。系统建议相关部门先进行政策核验，同时向您说明可能的替代支持与后续申请路径。",
  coordinationSuggestion: [
    "建议街道牵头，联合社区补充说明政策边界。",
    "建议住建窗口提供书面核验口径。",
    "建议同步评估适老化替代支持措施。",
  ],
  reportCards: [
    {
      title: "分析摘要卡",
      body: "系统已完成结构化提取、政策比对、案例参考、风险评估与建议生成。",
    },
    {
      title: "市民说明稿",
      body: "建议使用正式、克制、可解释的话术，突出“需核验”与“可协调”。",
    },
    {
      title: "协调建议单",
      body: "建议街道与住建窗口联合确认政策口径，并反馈给诉求人。",
    },
  ],
}
