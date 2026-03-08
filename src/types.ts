
export type AnalysisType = 'pros_cons' | 'comparison' | 'swot';

export interface DecisionAnalysis {
  title: string;
  summary: string;
  type: AnalysisType;
  data: any; // Structure depends on type
  verdict?: string;
}

export interface ProsConsData {
  pros: string[];
  cons: string[];
}

export interface ComparisonData {
  headers: string[];
  rows: {
    feature: string;
    [key: string]: string;
  }[];
}

export interface SWOTData {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}
