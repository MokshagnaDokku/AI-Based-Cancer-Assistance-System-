import React from 'react';
import { Heart, Mail, Phone, MapPin, Shield, Users, Award, Clock } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">About Our Assessment</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our breast cancer risk assessment tool is designed to help women understand their personal risk factors 
            and take proactive steps toward early detection and prevention.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-pink-50 to-blue-50 rounded-2xl p-8 mb-12">
          <div className="text-center">
            <div className="bg-white rounded-full p-4 w-16 h-16 mx-auto mb-4">
              <Heart className="text-pink-500 mx-auto" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
            <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
              To empower women with accessible, evidence-based tools for breast cancer risk assessment, 
              promoting early detection and informed healthcare decisions through education and personalized recommendations.
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="text-center">
            <div className="bg-pink-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
              <Shield className="text-pink-600 mx-auto" size={32} />
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Medically Reviewed</h4>
            <p className="text-gray-600 text-sm">
              Developed with input from oncologists and validated against current medical guidelines
            </p>
          </div>

          <div className="text-center">
            <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
              <Users className="text-blue-600 mx-auto" size={32} />
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Evidence-Based</h4>
            <p className="text-gray-600 text-sm">
              Based on established risk factors from peer-reviewed research and clinical studies
            </p>
          </div>

          <div className="text-center">
            <div className="bg-green-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
              <Award className="text-green-600 mx-auto" size={32} />
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Privacy First</h4>
            <p className="text-gray-600 text-sm">
              Your data is never stored or shared. All assessments are completely confidential
            </p>
          </div>

          <div className="text-center">
            <div className="bg-purple-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
              <Clock className="text-purple-600 mx-auto" size={32} />
            </div>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">Quick & Easy</h4>
            <p className="text-gray-600 text-sm">
              Complete assessment in just 2-3 minutes with instant, personalized results
            </p>
          </div>
        </div>

        {/* How We Calculate Risk */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">How We Calculate Your Risk</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Risk Factors Considered</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  Age and reproductive history
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  Family history and genetics
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  Personal medical history
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  Lifestyle factors
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  Hormone exposure
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Scoring System</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <span className="text-gray-600"><strong>0 points:</strong> No additional risk</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-600"><strong>1 point:</strong> Mild risk factor</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-600"><strong>2 points:</strong> Moderate risk factor</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                  <span className="text-gray-600"><strong>3 points:</strong> High risk factor</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Contact & Legal Information</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="text-center">
              <div className="bg-pink-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                <Mail className="text-pink-600 mx-auto" size={32} />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Email Support</h4>
              <p className="text-gray-600 text-sm mb-2">For questions about the assessment</p>
              <a href="mailto:support@breastcancerassessment.com" className="text-pink-600 hover:text-pink-700 font-medium">
                support@breastcancerassessment.com
              </a>
            </div>

            {/* Medical Inquiries */}
            <div className="text-center">
              <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                <Phone className="text-blue-600 mx-auto" size={32} />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Medical Inquiries</h4>
              <p className="text-gray-600 text-sm mb-2">For healthcare provider questions</p>
              <a href="mailto:medical@breastcancerassessment.com" className="text-blue-600 hover:text-blue-700 font-medium">
                medical@breastcancerassessment.com
              </a>
            </div>

            {/* Legal */}
            <div className="text-center">
              <div className="bg-gray-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                <MapPin className="text-gray-600 mx-auto" size={32} />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Legal & Privacy</h4>
              <p className="text-gray-600 text-sm mb-2">Terms, privacy, and compliance</p>
              <a href="mailto:legal@breastcancerassessment.com" className="text-gray-600 hover:text-gray-700 font-medium">
                legal@breastcancerassessment.com
              </a>
            </div>
          </div>

          {/* Legal Links */}
          <div className="border-t border-gray-200 mt-8 pt-6">
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#" className="text-gray-600 hover:text-pink-600 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-600 hover:text-pink-600 transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-600 hover:text-pink-600 transition-colors">Medical Disclaimer</a>
              <a href="#" className="text-gray-600 hover:text-pink-600 transition-colors">HIPAA Compliance</a>
              <a href="#" className="text-gray-600 hover:text-pink-600 transition-colors">Accessibility</a>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
            <p className="text-yellow-800 text-sm text-center">
              <strong>Medical Disclaimer:</strong> This assessment tool is for educational purposes only and does not constitute medical advice. 
              Always consult with qualified healthcare professionals for medical decisions and personalized care recommendations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}