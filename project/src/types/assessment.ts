export interface Question {
  id: string;
  text: string;
  options: Option[];
  category: 'personal' | 'family' | 'lifestyle' | 'medical';
}

export interface Option {
  text: string;
  score: number; // 0 = No risk, 1 = Mild risk, 2 = Moderate risk, 3 = High risk
}

export interface AssessmentResult {
  totalScore: number;
  maxScore: number;
  riskLevel: 'Low' | 'Moderate' | 'High';
  riskPercentage: number;
  recommendations: string[];
  categoryScores: {
    personal: number;
    family: number;
    lifestyle: number;
    medical: number;
  };
}

export interface UserAnswers {
  [questionId: string]: number;
}