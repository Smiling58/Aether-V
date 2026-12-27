export interface SyntheticDataRecipe {
  title: string;
  description: string;
  sampleInputs: Array<Record<string, any>>;
}

export interface EvaluationSuite {
  metricName: string;
  benchmarkTargets: string;
}

export interface BlueprintData {
  isFallback: boolean;
  appType: string;
  syntheticDataRecipe: SyntheticDataRecipe;
  evaluationSuite: EvaluationSuite;
  agentRecipe: string;
}

export interface Persona {
  name: string;
  avatar: string;
  description: string;
  cadence: string;
  frustrationThreshold: string;
  testScenario: string;
}

export interface SimulatedStep {
  step: number;
  agentState: string;
  thought: string;
  memoryHit: string;
  visualAnalysis: string;
  action: string;
  selector: string;
  confidence: number;
  selfHealingTriggered: boolean;
  healingNotes?: string;
}

export type ActiveTab = 'architecture' | 'simulator' | 'pipelines' | 'codebase' | 'calculator';
