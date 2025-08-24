import { Question } from '../types/assessment';

export const assessmentQuestions: Question[] = [
  // Personal Information
  {
    id: 'age',
    text: 'What is your current age?',
    category: 'personal',
    options: [
      { text: 'Under 30', score: 0 },
      { text: '30-39', score: 1 },
      { text: '40-49', score: 2 },
      { text: '50 and above', score: 3 }
    ]
  },
  {
    id: 'gender',
    text: 'What is your gender?',
    category: 'personal',
    options: [
      { text: 'Male', score: 0 },
      { text: 'Female', score: 2 },
      { text: 'Other', score: 1 }
    ]
  },
  {
    id: 'ethnicity',
    text: 'What is your ethnicity?',
    category: 'personal',
    options: [
      { text: 'Asian', score: 0 },
      { text: 'Hispanic/Latino', score: 1 },
      { text: 'African American', score: 1 },
      { text: 'Caucasian/White', score: 2 },
      { text: 'Other', score: 1 }
    ]
  },
  {
    id: 'menstrual_age',
    text: 'At what age did you start menstruating?',
    category: 'personal',
    options: [
      { text: '15 or older', score: 0 },
      { text: '13-14', score: 1 },
      { text: '12', score: 2 },
      { text: 'Under 12', score: 3 }
    ]
  },
  {
    id: 'menopause_status',
    text: 'What is your menopause status?',
    category: 'personal',
    options: [
      { text: 'Pre-menopausal', score: 1 },
      { text: 'Peri-menopausal', score: 1 },
      { text: 'Post-menopausal (natural)', score: 0 },
      { text: 'Post-menopausal (surgical)', score: 2 }
    ]
  },
  {
    id: 'menopause_age',
    text: 'If post-menopausal, at what age did menopause occur?',
    category: 'personal',
    options: [
      { text: 'Not applicable', score: 0 },
      { text: '55 or older', score: 2 },
      { text: '50-54', score: 1 },
      { text: 'Under 50', score: 0 }
    ]
  },

  // Family History
  {
    id: 'family_breast_cancer',
    text: 'Do you have a family history of breast cancer?',
    category: 'family',
    options: [
      { text: 'No family history', score: 0 },
      { text: 'Second-degree relative (grandmother, aunt)', score: 1 },
      { text: 'First-degree relative (mother, sister, daughter)', score: 3 },
      { text: 'Multiple relatives', score: 3 }
    ]
  },
  {
    id: 'family_ovarian_cancer',
    text: 'Do you have a family history of ovarian cancer?',
    category: 'family',
    options: [
      { text: 'No family history', score: 0 },
      { text: 'Second-degree relative', score: 1 },
      { text: 'First-degree relative', score: 2 },
      { text: 'Multiple relatives', score: 3 }
    ]
  },
  {
    id: 'family_male_breast_cancer',
    text: 'Do you have a family history of male breast cancer?',
    category: 'family',
    options: [
      { text: 'No', score: 0 },
      { text: 'Yes, distant relative', score: 1 },
      { text: 'Yes, close relative', score: 2 }
    ]
  },
  {
    id: 'genetic_testing',
    text: 'Have you had genetic testing for BRCA1/BRCA2 mutations?',
    category: 'family',
    options: [
      { text: 'No testing done', score: 0 },
      { text: 'Tested negative', score: 0 },
      { text: 'Tested positive for BRCA1', score: 3 },
      { text: 'Tested positive for BRCA2', score: 3 }
    ]
  },

  // Medical History
  {
    id: 'previous_breast_cancer',
    text: 'Have you ever been diagnosed with breast cancer?',
    category: 'medical',
    options: [
      { text: 'No', score: 0 },
      { text: 'Yes, more than 10 years ago', score: 2 },
      { text: 'Yes, within the last 10 years', score: 3 }
    ]
  },
  {
    id: 'breast_biopsies',
    text: 'Have you ever had a breast biopsy?',
    category: 'medical',
    options: [
      { text: 'No', score: 0 },
      { text: 'Yes, benign results', score: 1 },
      { text: 'Yes, atypical hyperplasia', score: 2 },
      { text: 'Yes, lobular carcinoma in situ (LCIS)', score: 3 }
    ]
  },
  {
    id: 'breast_density',
    text: 'What is your breast density (from mammogram report)?',
    category: 'medical',
    options: [
      { text: 'Mostly fatty', score: 0 },
      { text: 'Scattered fibroglandular', score: 1 },
      { text: 'Heterogeneously dense', score: 2 },
      { text: 'Extremely dense', score: 3 },
      { text: 'Unknown/Never had mammogram', score: 1 }
    ]
  },
  {
    id: 'hormone_therapy',
    text: 'Have you used hormone replacement therapy (HRT)?',
    category: 'medical',
    options: [
      { text: 'Never used', score: 0 },
      { text: 'Used for less than 5 years', score: 1 },
      { text: 'Used for 5-10 years', score: 2 },
      { text: 'Used for more than 10 years', score: 3 }
    ]
  },
  {
    id: 'birth_control',
    text: 'Have you used oral contraceptives (birth control pills)?',
    category: 'medical',
    options: [
      { text: 'Never used', score: 0 },
      { text: 'Used in the past, stopped >10 years ago', score: 0 },
      { text: 'Used in the past, stopped <10 years ago', score: 1 },
      { text: 'Currently using', score: 1 }
    ]
  },

  // Reproductive History
  {
    id: 'pregnancies',
    text: 'How many full-term pregnancies have you had?',
    category: 'personal',
    options: [
      { text: 'None', score: 2 },
      { text: '1', score: 1 },
      { text: '2-3', score: 0 },
      { text: '4 or more', score: 0 }
    ]
  },
  {
    id: 'first_pregnancy_age',
    text: 'At what age did you have your first full-term pregnancy?',
    category: 'personal',
    options: [
      { text: 'No pregnancies', score: 2 },
      { text: 'Under 20', score: 0 },
      { text: '20-24', score: 0 },
      { text: '25-29', score: 1 },
      { text: '30 or older', score: 2 }
    ]
  },
  {
    id: 'breastfeeding',
    text: 'Have you breastfed?',
    category: 'personal',
    options: [
      { text: 'Never breastfed', score: 1 },
      { text: 'Less than 6 months total', score: 1 },
      { text: '6-12 months total', score: 0 },
      { text: 'More than 12 months total', score: 0 }
    ]
  },

  // Lifestyle Factors
  {
    id: 'alcohol_consumption',
    text: 'How often do you consume alcohol?',
    category: 'lifestyle',
    options: [
      { text: 'Never', score: 0 },
      { text: 'Occasionally (1-2 drinks per week)', score: 1 },
      { text: 'Moderately (3-7 drinks per week)', score: 2 },
      { text: 'Heavily (more than 7 drinks per week)', score: 3 }
    ]
  },
  {
    id: 'smoking_status',
    text: 'What is your smoking status?',
    category: 'lifestyle',
    options: [
      { text: 'Never smoked', score: 0 },
      { text: 'Former smoker (quit >10 years ago)', score: 0 },
      { text: 'Former smoker (quit <10 years ago)', score: 1 },
      { text: 'Current smoker', score: 2 }
    ]
  },
  {
    id: 'physical_activity',
    text: 'How often do you engage in physical activity?',
    category: 'lifestyle',
    options: [
      { text: 'Rarely or never', score: 2 },
      { text: '1-2 times per week', score: 1 },
      { text: '3-4 times per week', score: 0 },
      { text: '5 or more times per week', score: 0 }
    ]
  },
  {
    id: 'bmi',
    text: 'What is your approximate BMI (Body Mass Index)?',
    category: 'lifestyle',
    options: [
      { text: 'Underweight (BMI < 18.5)', score: 0 },
      { text: 'Normal weight (BMI 18.5-24.9)', score: 0 },
      { text: 'Overweight (BMI 25-29.9)', score: 1 },
      { text: 'Obese (BMI ≥ 30)', score: 2 }
    ]
  },
  {
    id: 'diet_quality',
    text: 'How would you describe your diet?',
    category: 'lifestyle',
    options: [
      { text: 'Very healthy (lots of fruits, vegetables, whole grains)', score: 0 },
      { text: 'Moderately healthy', score: 1 },
      { text: 'Average', score: 1 },
      { text: 'Poor (high in processed foods, low in fruits/vegetables)', score: 2 }
    ]
  },

  // Additional Risk Factors
  {
    id: 'radiation_exposure',
    text: 'Have you had radiation therapy to the chest area?',
    category: 'medical',
    options: [
      { text: 'No', score: 0 },
      { text: 'Yes, as an adult', score: 2 },
      { text: 'Yes, as a child/teenager', score: 3 }
    ]
  },
  {
    id: 'stress_levels',
    text: 'How would you rate your stress levels?',
    category: 'lifestyle',
    options: [
      { text: 'Low', score: 0 },
      { text: 'Moderate', score: 1 },
      { text: 'High', score: 2 },
      { text: 'Very high', score: 3 }
    ]
  },
  {
    id: 'sleep_quality',
    text: 'How would you rate your sleep quality?',
    category: 'lifestyle',
    options: [
      { text: 'Excellent (7-9 hours, good quality)', score: 0 },
      { text: 'Good', score: 0 },
      { text: 'Fair', score: 1 },
      { text: 'Poor (less than 6 hours or poor quality)', score: 2 }
    ]
  },
  {
    id: 'mammogram_frequency',
    text: 'How often do you get mammograms?',
    category: 'medical',
    options: [
      { text: 'Annually as recommended', score: 0 },
      { text: 'Every 2 years', score: 1 },
      { text: 'Irregularly', score: 2 },
      { text: 'Never had one', score: 3 }
    ]
  },
  {
    id: 'self_exam_frequency',
    text: 'How often do you perform breast self-examinations?',
    category: 'medical',
    options: [
      { text: 'Monthly', score: 0 },
      { text: 'Every few months', score: 1 },
      { text: 'Rarely', score: 2 },
      { text: 'Never', score: 3 }
    ]
  }
];