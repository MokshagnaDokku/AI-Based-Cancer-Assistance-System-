import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { assessmentQuestions } from '../data/questions';
import { UserAnswers } from '../types/assessment';

interface AssessmentFormProps {
  onComplete: (answers: UserAnswers) => void;
  onBack: () => void;
}

export function AssessmentForm({ onComplete, onBack }: AssessmentFormProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});
  
  const currentQuestion = assessmentQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / assessmentQuestions.length) * 100;

  const handleAnswer = (score: number) => {
    const newAnswers = { ...answers, [currentQuestion.id]: score };
    setAnswers(newAnswers);

    if (currentQuestionIndex < assessmentQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else {
      onBack();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-white py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Question {currentQuestionIndex + 1} of {assessmentQuestions.length}
            </span>
            <span className="text-sm font-medium text-gray-600">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-pink-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="mb-6">
            <div className="text-sm font-medium text-pink-600 mb-2 uppercase tracking-wide">
              {currentQuestion.category.replace('_', ' ')} Information
            </div>
            <h2 className="text-2xl font-bold text-gray-800 leading-tight">
              {currentQuestion.text}
            </h2>
          </div>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.score)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 hover:border-pink-300 hover:bg-pink-50 ${
                  answers[currentQuestion.id] === option.score
                    ? 'border-pink-500 bg-pink-50'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-gray-800 font-medium">{option.text}</span>
                  {answers[currentQuestion.id] === option.score && (
                    <Check className="text-pink-500" size={20} />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            className="flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ChevronLeft size={20} />
            {currentQuestionIndex === 0 ? 'Back to Home' : 'Previous'}
          </button>

          {answers[currentQuestion.id] !== undefined && (
            <button
              onClick={() => {
                if (currentQuestionIndex < assessmentQuestions.length - 1) {
                  setCurrentQuestionIndex(currentQuestionIndex + 1);
                } else {
                  onComplete(answers);
                }
              }}
              className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              {currentQuestionIndex === assessmentQuestions.length - 1 ? 'Complete Assessment' : 'Next'}
              <ChevronRight size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}