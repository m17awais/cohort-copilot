export interface IdeaInput {
  ideaParagraph: string;
  founderName: string;
  targetMarket: string;
}

export interface ICPPersona {
  rank: number;
  role: string;
  companySize: string;
  painPoint: string;
  currentWorkaround: string;
  willingnessToPay: string;
  scoringRationale: string;
}

export interface PersonasOutput {
  personas: ICPPersona[];
  topPersona: ICPPersona;
  researchSummary: string;
}

export interface ValueProp {
  headline: string;
  body: string;
  icon: string;
}

export interface LandingCopy {
  heroHeadline: string;
  heroSubheadline: string;
  heroCtaText: string;
  valueProps: [ValueProp, ValueProp, ValueProp];
  faq: Array<{ question: string; answer: string }>;
  finalCtaHeadline: string;
  finalCtaSubtext: string;
}

export interface InterviewQuestion {
  rank: number;
  question: string;
  rationale: string;
  signalType: "WTP" | "pain" | "behavior" | "alternatives" | "context";
}

export interface InterviewScript {
  targetPersona: string;
  intro: string;
  questions: InterviewQuestion[];
  closingPrompt: string;
}

export interface KillSignal {
  metric: string;
  measurement: string;
  pivotThreshold: string;
  pressOnThreshold: string;
  measurementMethod: string;
  timeframe: string;
}

export interface KillCriteria {
  reviewDate: string;
  signals: [KillSignal, KillSignal, KillSignal];
  decisionFramework: string;
}

export interface PipelineOutput {
  input: IdeaInput;
  personas?: PersonasOutput;
  landingCopy?: LandingCopy;
  interviewScript?: InterviewScript;
  killCriteria?: KillCriteria;
  runId: string;
  completedAt?: string;
  errors: Record<string, string>;
}
