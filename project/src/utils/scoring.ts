import { UserAnswers, AssessmentResult } from '../types/assessment';
import { assessmentQuestions } from '../data/questions';

export function calculateRiskScore(answers: UserAnswers): AssessmentResult {
  let totalScore = 0;
  let maxScore = 0;
  
  const categoryScores = {
    personal: 0,
    family: 0,
    lifestyle: 0,
    medical: 0
  };

  const categoryMaxScores = {
    personal: 0,
    family: 0,
    lifestyle: 0,
    medical: 0
  };

  // Calculate scores for each category
  assessmentQuestions.forEach(question => {
    const userScore = answers[question.id] || 0;
    const maxQuestionScore = Math.max(...question.options.map(opt => opt.score));
    
    totalScore += userScore;
    maxScore += maxQuestionScore;
    
    categoryScores[question.category] += userScore;
    categoryMaxScores[question.category] += maxQuestionScore;
  });

  // Calculate risk percentage
  const riskPercentage = Math.round((totalScore / maxScore) * 100);

  // Determine risk level
  let riskLevel: 'Low' | 'Moderate' | 'High';
  if (riskPercentage < 30) {
    riskLevel = 'Low';
  } else if (riskPercentage < 60) {
    riskLevel = 'Moderate';
  } else {
    riskLevel = 'High';
  }

  // Generate recommendations based on risk level and specific factors
  const recommendations = generateRecommendations(riskLevel, answers, categoryScores);

  return {
    totalScore,
    maxScore,
    riskLevel,
    riskPercentage,
    recommendations,
    categoryScores
  };
}

function generateRecommendations(
  riskLevel: 'Low' | 'Moderate' | 'High',
  answers: UserAnswers,
  categoryScores: { personal: number; family: number; lifestyle: number; medical: number }
): string[] {
  const recommendations: string[] = [];

  // Base recommendations for all risk levels
  recommendations.push('Perform monthly breast self-examinations');
  recommendations.push('Maintain a healthy diet rich in fruits and vegetables');
  recommendations.push('Engage in regular physical activity (at least 150 minutes per week)');

  // Risk level specific recommendations
  if (riskLevel === 'Low') {
    recommendations.push('Continue routine mammography screening as recommended by your doctor');
    recommendations.push('Maintain current healthy lifestyle habits');
  } else if (riskLevel === 'Moderate') {
    recommendations.push('Discuss earlier or more frequent mammography screening with your healthcare provider');
    recommendations.push('Consider genetic counseling if you have significant family history');
    recommendations.push('Focus on modifiable risk factors like diet, exercise, and alcohol consumption');
    recommendations.push('Schedule annual clinical breast examinations');
  } else { // High risk
    recommendations.push('Consult with a breast specialist or oncologist immediately');
    recommendations.push('Discuss high-risk screening options including MRI');
    recommendations.push('Consider genetic counseling and testing');
    recommendations.push('Explore preventive measures with your healthcare team');
    recommendations.push('Consider joining a high-risk surveillance program');
  }

  // Specific recommendations based on answers
  if (answers.family_breast_cancer >= 2) {
    recommendations.push('Genetic counseling is strongly recommended due to family history');
  }

  if (answers.alcohol_consumption >= 2) {
    recommendations.push('Consider reducing alcohol consumption to lower your risk');
  }

  if (answers.physical_activity >= 2) {
    recommendations.push('Increase physical activity to help reduce breast cancer risk');
  }

  if (answers.mammogram_frequency >= 2) {
    recommendations.push('Establish a regular mammography screening schedule with your doctor');
  }

  if (answers.bmi >= 2) {
    recommendations.push('Maintain a healthy weight through diet and exercise');
  }

  return recommendations;
}