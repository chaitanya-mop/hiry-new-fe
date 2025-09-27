import React from 'react';
import { FileText, Shield, Users, Gavel, AlertTriangle, CheckCircle, Globe, Mail } from 'lucide-react';

const TermsOfService: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg border border-gray-200 p-8">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <FileText className="w-12 h-12 text-primary-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-gray-600">Last updated: January 2024</p>
      </div>

      <div className="space-y-8">
        <section>
          <div className="flex items-center mb-4">
            <CheckCircle className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Acceptance of Terms</h2>
          </div>
          <div className="bg-blue-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              Welcome to Hiry AI! By accessing or using our platform, you agree to be bound by these Terms of Service and our Privacy Policy. If you don't agree with any part of these terms, please don't use our services.
            </p>
            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <h4 className="font-semibold text-gray-900 mb-2">What This Means:</h4>
              <p className="text-sm text-gray-600">
                These terms create a legal agreement between you and Hiry AI. They govern your use of our AI-powered job search and recruitment platform, including all features like Smart Push, skill assessments, and analytics.
              </p>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center mb-4">
            <Users className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">User Accounts & Responsibilities</h2>
          </div>
          <div className="bg-green-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              To use Hiry AI, you must create an account and provide accurate information. You're responsible for maintaining the security of your account.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                  <Shield className="w-4 h-4 text-green-600 mr-2" />
                  Account Security
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Keep your password secure</li>
                  <li>• Don't share account access</li>
                  <li>• Report suspicious activity</li>
                  <li>• Use two-factor authentication</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                  <FileText className="w-4 h-4 text-green-600 mr-2" />
                  Profile Accuracy
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Provide truthful information</li>
                  <li>• Keep profile updated</li>
                  <li>• Verify work experience</li>
                  <li>• Use professional content</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center mb-4">
            <Globe className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Platform Services</h2>
          </div>
          <div className="bg-purple-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              Hiry AI provides AI-powered job search and recruitment services. Here's what you can expect:
            </p>
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <h4 className="font-semibold text-gray-900 mb-2">For Job Seekers:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• AI-powered job matching and recommendations</li>
                  <li>• Smart Push technology for targeted resume distribution</li>
                  <li>• Skill assessments and certifications</li>
                  <li>• Application tracking and analytics</li>
                  <li>• Professional networking tools</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <h4 className="font-semibold text-gray-900 mb-2">For Employers:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Advanced candidate search and filtering</li>
                  <li>• AI-powered candidate matching</li>
                  <li>• Resume database access</li>
                  <li>• Recruitment analytics and insights</li>
                  <li>• Job posting and management tools</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center mb-4">
            <AlertTriangle className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Prohibited Uses</h2>
          </div>
          <div className="bg-red-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              To maintain a safe and professional environment, the following activities are strictly prohibited:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-red-200">
                <h4 className="font-semibold text-red-900 mb-2">Content Violations</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• False or misleading information</li>
                  <li>• Discriminatory content</li>
                  <li>• Spam or unsolicited messages</li>
                  <li>• Inappropriate or offensive material</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4 border border-red-200">
                <h4 className="font-semibold text-red-900 mb-2">System Abuse</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Automated scraping or data mining</li>
                  <li>• Circumventing security measures</li>
                  <li>• Creating multiple fake accounts</li>
                  <li>• Interfering with platform operations</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center mb-4">
            <Shield className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Intellectual Property</h2>
          </div>
          <div className="bg-orange-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              Hiry AI respects intellectual property rights and expects users to do the same.
            </p>
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Our Rights</h4>
                <p className="text-sm text-gray-600">
                  Hiry AI owns all rights to the platform, including software, algorithms, design, and branding. 
                  Our AI technology and matching algorithms are proprietary and protected by intellectual property laws.
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Your Rights</h4>
                <p className="text-sm text-gray-600">
                  You retain ownership of your profile content, resume, and personal information. 
                  By using our platform, you grant us a license to use this content to provide our services.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center mb-4">
            <Gavel className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Limitation of Liability</h2>
          </div>
          <div className="bg-yellow-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              While we strive to provide excellent service, please understand our limitations:
            </p>
            <div className="space-y-3">
              <div className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Service Availability</h4>
                  <p className="text-sm text-gray-600">
                    We cannot guarantee 100% uptime or uninterrupted service. Maintenance and updates may cause temporary disruptions.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Job Placement</h4>
                  <p className="text-sm text-gray-600">
                    Hiry AI is a platform that connects job seekers with employers. We don't guarantee job placement or hiring outcomes.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Third-Party Content</h4>
                  <p className="text-sm text-gray-600">
                    We're not responsible for content posted by users or linked external websites.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center mb-4">
            <FileText className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Termination</h2>
          </div>
          <div className="bg-gray-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              Either party may terminate this agreement under certain circumstances:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">You May Terminate</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Delete your account anytime</li>
                  <li>• Stop using our services</li>
                  <li>• Request data deletion</li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">We May Terminate</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Violation of terms</li>
                  <li>• Fraudulent activity</li>
                  <li>• Extended inactivity</li>
                  <li>• Legal requirements</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center mb-4">
            <Mail className="w-6 h-6 text-primary-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">Contact & Support</h2>
          </div>
          <div className="bg-blue-50 rounded-lg p-6">
            <p className="text-gray-700 mb-4">
              Questions about these terms? Need help with your account? We're here to assist:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 text-center">
                <Mail className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-900">Email Support</h4>
                <p className="text-sm text-gray-600">support@hiry.ai</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center">
                <FileText className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-900">Legal Inquiries</h4>
                <p className="text-sm text-gray-600">legal@hiry.ai</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center">
                <Globe className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-900">Help Center</h4>
                <p className="text-sm text-gray-600">help.hiry.ai</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-gray-200 pt-8">
          <div className="bg-primary-50 rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-primary-900 mb-2">Agreement Updates</h3>
            <p className="text-primary-800 mb-4">
              We may update these terms periodically to reflect changes in our services or legal requirements. 
              We'll notify you of significant changes and give you time to review them before they take effect.
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm text-primary-700">
              <span>Effective Date: January 1, 2024</span>
              <span>•</span>
              <span>Version 1.0</span>
              <span>•</span>
              <span>© 2024 Hiry AI</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;