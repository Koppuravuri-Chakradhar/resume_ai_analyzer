
export interface ImprovementSuggestion {
  section: string;
  original: string;
  improved: string;
  explanation: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface ScoreBreakdown {
  keywords: number;
  experience: number;
  formatting: number;
  impact: number;
}

export interface SkillsAnalysis {
  hard: string[];
  soft: string[];
}

export interface AtsAnalysisResult {
  score: number;
  scoreBreakdown: ScoreBreakdown;
  matchLevel: 'Low' | 'Medium' | 'High' | 'Perfect';
  summaryAnalysis: string;
  missingKeywords: string[];
  presentKeywords: string[];
  skills: SkillsAnalysis;
  formattingIssues: string[];
  tailoredSummary: string;
  improvements: ImprovementSuggestion[];
}

export enum AppState {
  LANDING = 'LANDING',
  INPUT = 'INPUT',
  ANALYZING = 'ANALYZING',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}

export interface ResumeFile {
  base64: string;
  mimeType: string;
  name: string;
}

export interface UserInput {
  resumeFile: ResumeFile | null;
  jobDescription: string;
}
