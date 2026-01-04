export type Mode = 'generate' | 'validate';

export type Domain = 
  | 'ML' 
  | 'AI' 
  | 'DBMS' 
  | 'CN' 
  | 'OS' 
  | 'Cybersecurity' 
  | 'Web' 
  | 'IoT' 
  | 'AR/VR'
  | 'Blockchain'
  | 'Cloud Computing';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type AcademicLevel = 'Diploma' | 'Undergraduate' | 'Final Year' | 'Post Graduate' | 'Industry Grade';

export interface GenerateFormData {
  domain: Domain;
  difficulty: Difficulty;
  technologies: string[];
  academicLevel: AcademicLevel;
  useCasePreference?: string;
}

export interface ValidateFormData {
  ideaDescription: string;
  intendedDomain: Domain;
  techStack: string[];
  teamSize?: number;
  timeConstraint?: string;
}

export interface TechStack {
  frontend: string[];
  backend: string[];
  database: string[];
  aiModels: string[];
  apis: string[];
}

export interface FeasibilityAnalysis {
  time: string;
  skill: string;
  resource: string;
  riskLevel: 'Low' | 'Medium' | 'High';
}

export interface EvaluationScore {
  problemRelevance: number;
  technicalDepth: number;
  innovation: number;
  presentationPotential: number;
  overallImpression: string;
}

export interface VivaQuestion {
  question: string;
  hint: string;
}

export interface PortfolioValue {
  skillsDemonstrated: string[];
  industryRelevance: string;
  interviewTalkingPoints: string[];
  resumeDescription: string;
}

export interface ProjectOutput {
  title: string;
  problemStatement: string;
  proposedSolution: string;
  techStack: TechStack;
  coreFeatures: string[];
  innovation: string;
  feasibility: FeasibilityAnalysis;
  evaluation: EvaluationScore;
  improvements: string[];
  vivaQuestions: {
    basic: VivaQuestion[];
    intermediate: VivaQuestion[];
    advanced: VivaQuestion[];
  };
  extensions: {
    finalYear: string;
    startup: string;
    research: string;
  };
  portfolioValue: PortfolioValue;
}
