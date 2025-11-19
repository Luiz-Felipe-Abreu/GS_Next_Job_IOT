export interface Skill {
  name: string;
  level: 'Básico' | 'Intermediário' | 'Avançado';
  percentage: number;
}

export interface AnalysisResult {
  fileName: string;
  fileSize: string;
  overallScore: number;
  skills: Skill[];
  strengths: string[];
  improvements: string[];
  recommendations: string[];
}
