import React, { useState } from 'react';
import { ArrowLeft, MapPin, Briefcase, Clock, DollarSign, Users, Building, Award, Heart, Share, Bookmark, Send } from 'lucide-react';
import Swal from 'sweetalert2';

interface JobDetailPageProps {
  jobId: string;
  onBack: () => void;
}

const JobDetailPage: React.FC<JobDetailPageProps> = ({ jobId, onBack }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  // Mock job data - in a real app, this would be fetched based on jobId
  const job = {
    id: jobId,
    title: 'Senior Product Designer',
    company: 'Stripe',
    logo: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
    location: 'San Francisco, CA',
    type: 'Full-time',
    posted: '2 days ago',
    salary: '$150k - $200k',
    remote: false,
    matchPercentage: 95,
    applicants: 127,
    description: `We're looking for a Senior Product Designer to join our design team and help shape the future of online payments. You'll work closely with product managers, engineers, and other designers to create beautiful, functional experiences for millions of businesses worldwide.

In this role, you'll be responsible for designing user experiences across our core payment products, conducting user research, and collaborating with cross-functional teams to bring ideas to life. We value designers who can think strategically about product direction while also sweating the details of interaction design.`,
    responsibilities: [
      'Design end-to-end user experiences for payment products',
      'Conduct user research and usability testing',
      'Collaborate with product managers and engineers',
      'Maintain and evolve our design system',
      'Present design concepts to stakeholders',
      'Mentor junior designers on the team'
    ],
    requirements: [
      '5+ years of product design experience',
      'Strong portfolio demonstrating UX/UI design skills',
      'Experience with design tools (Figma, Sketch, etc.)',
      'Understanding of user research methodologies',
      'Experience working in agile development environments',
      'Excellent communication and presentation skills'
    ],
    skills: [
      { name: 'Figma', required: true },
      { name: 'User Research', required: true },
      { name: 'Prototyping', required: true },
      { name: 'Design Systems', required: false },
      { name: 'Usability Testing', required: false },
      { name: 'Interaction Design', required: true }
    ],
    benefits: [
      'Competitive salary and equity',
      'Health, dental, and vision insurance',
      'Unlimited PTO',
      'Remote work flexibility',
      '$1,000 annual learning budget',
      'Top-tier equipment and workspace setup'
    ],
    companyInfo: {
      size: '1,000-5,000 employees',
      industry: 'Financial Services',
      founded: '2010',
      website: 'https://stripe.com'
    }
  };

  const handleApply = () => {
    setShowApplicationForm(true);
  };

  const handleQuickApply = () => {
    Swal.fire({
      title: '🎉 Application Submitted!',
      text: 'Your application has been sent successfully. You\'ll hear back from the employer soon.',
      icon: 'success',
      confirmButtonText: 'Great!',
      confirmButtonColor: '#ed0055',
      background: '#ffffff',
      borderRadius: '16px',
      showClass: {
        popup: 'animate__animated animate__fadeInUp animate__faster'
      },
      hideClass: {
        popup: 'animate__animated animate__fadeOutDown animate__faster'
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center text-gray-600 hover:text-primary-600 transition-colors mb-6"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to Jobs
      </button>

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        {/* Job Header */}
        <div className="p-8 border-b border-gray-200">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4">
              <img
                src={job.logo}
                alt={job.company}
                className="w-16 h-16 rounded-lg"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
                  <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-sm font-medium">
                    {job.matchPercentage}% match
                  </span>
                </div>
                <p className="text-xl text-primary-600 font-medium mb-3">{job.company}</p>
                <div className="flex items-center space-x-6 text-gray-600">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {job.location}
                  </span>
                  <span className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1" />
                    {job.type}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {job.posted}
                  </span>
                  <span className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-1" />
                    {job.salary}
                  </span>
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {job.applicants} applicants
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current text-primary-600' : 'text-gray-600'}`} />
              </button>
              <button className="p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Share className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={handleApply}
                className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>

        {/* Job Content */}
        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Job Description */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Description</h2>
                <div className="prose prose-gray max-w-none">
                  {job.description.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-gray-700 leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Responsibilities */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Key Responsibilities</h2>
                <ul className="space-y-2">
                  {job.responsibilities.map((responsibility, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-gray-700">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Requirements */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Requirements</h2>
                <ul className="space-y-2">
                  {job.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-gray-700">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Required Skills</h2>
                <div className="flex flex-wrap gap-3">
                  {job.skills.map((skill, index) => (
                    <span
                      key={index}
                      className={`px-3 py-2 rounded-lg text-sm font-medium ${
                        skill.required
                          ? 'bg-primary-50 text-primary-600 border border-primary-200'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {skill.name}
                      {skill.required && <span className="ml-1 text-xs">*</span>}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2">* Required skills</p>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Benefits & Perks</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {job.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center">
                      <Award className="w-4 h-4 text-green-600 mr-2" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Apply */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Apply</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Apply with your default resume and cover letter
                </p>
                <button
                  onClick={handleQuickApply}
                  className="w-full px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
                >
                  Quick Apply
                </button>
              </div>

              {/* Company Info */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">About {job.company}</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Industry:</span>
                    <span className="text-gray-900">{job.companyInfo.industry}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Company size:</span>
                    <span className="text-gray-900">{job.companyInfo.size}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Founded:</span>
                    <span className="text-gray-900">{job.companyInfo.founded}</span>
                  </div>
                </div>
                <button className="w-full mt-4 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  View Company Page
                </button>
              </div>

              {/* Similar Jobs */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Similar Jobs</h3>
                <div className="space-y-4">
                  {[
                    { title: 'Product Designer', company: 'Figma', match: 92 },
                    { title: 'UX Designer', company: 'Adobe', match: 88 },
                    { title: 'Design Lead', company: 'Airbnb', match: 85 }
                  ].map((similarJob, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{similarJob.title}</p>
                        <p className="text-xs text-gray-600">{similarJob.company}</p>
                      </div>
                      <span className="text-xs text-green-600 font-medium">
                        {similarJob.match}% match
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Application Form Modal */}
      {showApplicationForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Apply to {job.title}</h2>
                <button
                  onClick={() => setShowApplicationForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cover Letter
                  </label>
                  <textarea
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Tell us why you're interested in this role..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Resume
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                    <option>Senior Product Designer Resume</option>
                    <option>UX Research Focused Resume</option>
                  </select>
                </div>
              </div>
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowApplicationForm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowApplicationForm(false);
                    alert('Application submitted successfully!');
                  }}
                  className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Submit Application
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetailPage;