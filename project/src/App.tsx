import React from 'react';
import { useState } from 'react';
import { Check, Heart, Shield, Users, ChevronRight, Stethoscope, Clock, FileText, Star } from 'lucide-react';
import { AssessmentForm } from './components/AssessmentForm';
import { ResultsPage } from './components/ResultsPage';
import { AboutSection } from './components/AboutSection';
import { calculateRiskScore } from './utils/scoring';
import { UserAnswers, AssessmentResult } from './types/assessment';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'assessment' | 'results'>('home');
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);

  const startAssessment = () => {
    setCurrentView('assessment');
  };

  const handleAssessmentComplete = (answers: UserAnswers) => {
    const result = calculateRiskScore(answers);
    setAssessmentResult(result);
    setCurrentView('results');
  };

  const handleRestart = () => {
    setCurrentView('home');
    setAssessmentResult(null);
  };

  const handleBackToHome = () => {
    setCurrentView('home');
  };

  if (currentView === 'assessment') {
    return <AssessmentForm onComplete={handleAssessmentComplete} onBack={handleBackToHome} />;
  }

  if (currentView === 'results' && assessmentResult) {
    return <ResultsPage result={assessmentResult} onRestart={handleRestart} />;
  }

  return (
    <div className="min-h-screen bg-white font-inter">
      {/* Sticky CTA Button */}
      <div className="fixed bottom-4 right-4 z-50 md:hidden">
        <button
          onClick={startAssessment}
          className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full shadow-lg font-semibold text-sm transition-all duration-200 flex items-center gap-2"
        >
          <Stethoscope size={18} />
          Start Assessment
        </button>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-50 via-blue-50 to-white py-12 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
                Worried About Breast Cancer?{' '}
                <span className="text-pink-600">Get a Free Risk Checkup</span>{' '}
                in Just 2 Minutes.
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Answer a few simple questions to understand your risk. Fast, free, and private.
              </p>

              <button
                onClick={startAssessment}
                className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center gap-3 shadow-lg hover:shadow-xl"
              >
                <Stethoscope size={24} />
                Start My Risk Assessment
                <ChevronRight size={20} />
              </button>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Check className="text-green-600" size={16} />
                  </div>
                  <span className="text-gray-700 font-medium">100% Private & Confidential</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Shield className="text-blue-600" size={16} />
                  </div>
                  <span className="text-gray-700 font-medium">Medically Reviewed</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="bg-purple-100 p-2 rounded-full">
                    <Heart className="text-purple-600" size={16} />
                  </div>
                  <span className="text-gray-700 font-medium">No Signup or Payment Needed</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="bg-pink-100 p-2 rounded-full">
                    <FileText className="text-pink-600" size={16} />
                  </div>
                  <span className="text-gray-700 font-medium">Personalized Report</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="bg-gradient-to-r from-pink-200 to-blue-200 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="bg-white rounded-full p-6 inline-block mb-4 shadow-lg">
                    <Heart className="text-pink-500" size={48} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Your Health Matters</h3>
                  <p className="text-gray-600">Take control with early detection</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get your personalized breast cancer risk assessment in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center group">
              <div className="bg-pink-100 rounded-full p-6 w-20 h-20 mx-auto mb-6 group-hover:bg-pink-200 transition-colors">
                <Clock className="text-pink-600 mx-auto" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Step 1: Take the 2-minute assessment</h3>
              <p className="text-gray-600 leading-relaxed">
                Answer simple questions about your health history, lifestyle, and family background
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center group">
              <div className="bg-blue-100 rounded-full p-6 w-20 h-20 mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <FileText className="text-blue-600 mx-auto" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Step 2: View your personalized risk profile</h3>
              <p className="text-gray-600 leading-relaxed">
                Receive an instant, personalized breast cancer risk assessment based on current medical guidelines
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center group">
              <div className="bg-green-100 rounded-full p-6 w-20 h-20 mx-auto mb-6 group-hover:bg-green-200 transition-colors">
                <Users className="text-green-600 mx-auto" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Step 3: Get expert recommendations</h3>
              <p className="text-gray-600 leading-relaxed">
                Receive personalized screening recommendations and next steps from healthcare professionals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Motivational Section */}
      <section className="py-16 bg-gradient-to-r from-pink-50 to-blue-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex justify-center mb-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={20} />
                  ))}
                </div>
              </div>
              <blockquote className="text-xl md:text-2xl font-medium text-gray-800 mb-4 italic">
                "This helped me understand my risk — and take action early."
              </blockquote>
              <p className="text-gray-600 font-medium">Sarah M., 42</p>
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              Early detection saves lives. Take the first step today.
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of women who have taken control of their health with our free, confidential assessment.
            </p>
            
            <button
              onClick={startAssessment}
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center gap-3 shadow-lg hover:shadow-xl mx-auto"
            >
              <Stethoscope size={24} />
              Start My Assessment Now
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Heart className="text-pink-400" size={24} />
                Breast Cancer Risk Assessment
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Empowering women with knowledge and early detection tools for better health outcomes.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-pink-400 transition-colors">About the Assessment</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Contact Support</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Need Help?</h4>
              <p className="text-gray-300 mb-4">
                Have questions about the assessment? We're here to help.
              </p>
              <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200">
                Contact Support
              </button>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Stay Informed</h4>
              <p className="text-gray-300 mb-4">
                Get the latest breast health tips and early detection reminders delivered to your inbox.
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-colors"
                />
                <button className="w-full bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200">
                  Subscribe to Health Updates
                </button>
                <p className="text-xs text-gray-400">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <div className="mb-6">
              <button
                onClick={startAssessment}
                className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center gap-3 shadow-lg hover:shadow-xl mx-auto"
              >
                <Stethoscope size={24} />
                Start Now — It's Fast, Free & Confidential
                <ChevronRight size={20} />
              </button>
            </div>
            <p className="text-gray-400">
              © 2025 Breast Cancer Risk Assessment. This tool is for educational purposes only and should not replace professional medical advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;