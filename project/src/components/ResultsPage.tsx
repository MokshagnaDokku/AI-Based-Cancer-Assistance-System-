import React from 'react';
import { AssessmentResult } from '../types/assessment';
import { Heart, AlertTriangle, CheckCircle, ArrowRight, Download, Share2 } from 'lucide-react';

interface ResultsPageProps {
  result: AssessmentResult;
  onRestart: () => void;
}

export function ResultsPage({ result, onRestart }: ResultsPageProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low': return 'text-green-600 bg-green-100';
      case 'Moderate': return 'text-yellow-600 bg-yellow-100';
      case 'High': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'Low': return <CheckCircle className="text-green-600" size={24} />;
      case 'Moderate': return <AlertTriangle className="text-yellow-600" size={24} />;
      case 'High': return <AlertTriangle className="text-red-600" size={24} />;
      default: return <Heart className="text-gray-600" size={24} />;
    }
  };

  const getRiskMessage = (level: string) => {
    switch (level) {
      case 'Low':
        return 'Your assessment indicates a lower risk for breast cancer. Continue with routine screening and healthy lifestyle habits.';
      case 'Moderate':
        return 'Your assessment indicates a moderate risk for breast cancer. Consider discussing enhanced screening options with your healthcare provider.';
      case 'High':
        return 'Your assessment indicates a higher risk for breast cancer. We strongly recommend consulting with a healthcare professional for personalized screening and prevention strategies.';
      default:
        return 'Assessment completed.';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-blue-50 to-white py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="bg-white rounded-full p-4 w-20 h-20 mx-auto mb-4 shadow-lg">
            <Heart className="text-pink-500 mx-auto" size={48} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Your Breast Cancer Risk Assessment Results
          </h1>
          <p className="text-lg text-gray-600">
            Based on your responses, here's your personalized risk profile
          </p>
        </div>

        {/* Risk Level Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-center mb-6">
            {getRiskIcon(result.riskLevel)}
          </div>
          
          <div className="text-center mb-6">
            <div className={`inline-block px-6 py-3 rounded-full font-bold text-lg ${getRiskColor(result.riskLevel)}`}>
              {result.riskLevel} Risk Level
            </div>
            <div className="mt-4">
              <div className="text-4xl font-bold text-gray-800 mb-2">
                {result.riskPercentage}%
              </div>
              <p className="text-gray-600">
                Risk Score: {result.totalScore} out of {result.maxScore}
              </p>
            </div>
          </div>

          <p className="text-gray-700 text-center leading-relaxed">
            {getRiskMessage(result.riskLevel)}
          </p>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Risk Factor Breakdown</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(result.categoryScores).map(([category, score]) => (
              <div key={category} className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-gray-800 capitalize">
                    {category.replace('_', ' ')} Factors
                  </h3>
                  <span className="text-lg font-bold text-gray-600">{score}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-pink-500 h-2 rounded-full"
                    style={{ width: `${Math.min((score / 15) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Personalized Recommendations</h2>
          
          <div className="space-y-4">
            {result.recommendations.map((recommendation, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                <ArrowRight className="text-blue-600 mt-0.5 flex-shrink-0" size={16} />
                <p className="text-gray-700">{recommendation}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Important Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 mb-8">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-yellow-600 mt-1 flex-shrink-0" size={20} />
            <div>
              <h3 className="font-semibold text-yellow-800 mb-2">Important Disclaimer</h3>
              <p className="text-yellow-700 text-sm leading-relaxed">
                This assessment is for educational purposes only and should not replace professional medical advice. 
                Please consult with your healthcare provider to discuss your individual risk factors and develop 
                an appropriate screening plan. Early detection through regular screening is key to successful treatment.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onRestart}
            className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2"
          >
            Take Assessment Again
          </button>
          
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2">
            <Download size={20} />
            Download Report
          </button>
          
          <button className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2">
            <Share2 size={20} />
            Share Results
          </button>
        </div>

        {/* Contact Information */}
        <div className="text-center mt-8 p-6 bg-white rounded-lg shadow">
          <p className="text-gray-600 mb-2">Need help interpreting your results?</p>
          <p className="text-pink-600 font-semibold">Contact our support team at support@breastcancerassessment.com</p>
        </div>
      </div>
    </div>
  );
}