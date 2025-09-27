import React from 'react';
import { Shield, Eye, Lock, Users, Database, Globe, Mail, Phone } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <Shield className="w-12 h-12 text-primary-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-gray-600">Last updated: January 2024</p>
      </div>

      <div className="space-y-8">
        <section>
          <div className="flex items-center mb-4">
            <Eye className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Information We Collect</h2>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              At Hiry AI, we collect information to provide you with the best job search and recruitment experience:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span><strong>Profile Information:</strong> Name, email, phone number, location, work experience, education, and skills</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span><strong>Resume Data:</strong> Professional documents, certifications, and portfolio items</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span><strong>Usage Analytics:</strong> How you interact with our platform, search queries, and preferences</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span><strong>Communication Data:</strong> Messages, application history, and feedback</span>
              </li>
            </ul>
          </div>
        </section>

        <section>
          <div className="flex items-center mb-4">
            <Database className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">How We Use Your Information</h2>
          </div>
          <div className="bg-blue-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              We use your information to enhance your experience and provide intelligent job matching:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Smart Matching</h4>
                <p className="text-sm text-gray-600">AI-powered job recommendations based on your skills and preferences</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Profile Optimization</h4>
                <p className="text-sm text-gray-600">Suggestions to improve your profile visibility and success rate</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Smart Push Technology</h4>
                <p className="text-sm text-gray-600">Targeted resume distribution to relevant employers and recruiters</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Analytics & Insights</h4>
                <p className="text-sm text-gray-600">Performance tracking and market intelligence for better outcomes</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center mb-4">
            <Lock className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Data Security & Protection</h2>
          </div>
          <div className="bg-green-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              Your data security is our top priority. We implement industry-leading security measures:
            </p>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <Lock className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-gray-700">End-to-end encryption for all data transmission</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <Shield className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-gray-700">SOC 2 Type II compliant infrastructure</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <Database className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-gray-700">Regular security audits and penetration testing</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <Users className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-gray-700">Strict access controls and employee training</span>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center mb-4">
            <Users className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Information Sharing</h2>
          </div>
          <div className="bg-orange-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              We only share your information in specific circumstances:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span><strong>With Your Consent:</strong> When you apply to jobs or use Smart Push features</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span><strong>Service Providers:</strong> Trusted partners who help us operate the platform</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span><strong>Legal Requirements:</strong> When required by law or to protect our users</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span><strong>Aggregated Data:</strong> Anonymous, statistical data for research and improvement</span>
              </li>
            </ul>
          </div>
        </section>

        <section>
          <div className="flex items-center mb-4">
            <Globe className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Your Rights & Controls</h2>
          </div>
          <div className="bg-purple-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              You have full control over your personal information:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <h4 className="font-semibold text-gray-900 mb-2">Access & Download</h4>
                <p className="text-sm text-gray-600">Request a copy of all your personal data</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <h4 className="font-semibold text-gray-900 mb-2">Update & Correct</h4>
                <p className="text-sm text-gray-600">Modify or correct your profile information anytime</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <h4 className="font-semibold text-gray-900 mb-2">Delete Account</h4>
                <p className="text-sm text-gray-600">Permanently remove your account and all associated data</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <h4 className="font-semibold text-gray-900 mb-2">Privacy Settings</h4>
                <p className="text-sm text-gray-600">Control who can see your profile and contact you</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center mb-4">
            <Mail className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Contact Us</h2>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              Have questions about our privacy practices? We're here to help:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-primary-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">Email</p>
                  <p className="text-sm text-gray-600">privacy@hiry.ai</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-primary-600 mr-3" />
                <div>
                  <p className="font-medium text-gray-900">Phone</p>
                  <p className="text-sm text-gray-600">1-800-HIRY-AI</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-gray-200 pt-8">
          <div className="bg-primary-50 rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-primary-900 mb-2">Commitment to Privacy</h3>
            <p className="text-primary-800">
              At Hiry AI, we believe privacy is a fundamental right. We're committed to transparency, 
              security, and giving you control over your personal information. This policy may be updated 
              periodically, and we'll notify you of any significant changes.
            </p>
            <p className="text-sm text-primary-700 mt-4">
              © 2024 Hiry AI. All rights reserved.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;