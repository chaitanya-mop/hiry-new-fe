import React from 'react';
import { Plus, X, Briefcase, Building } from 'lucide-react';

const RightSidebar: React.FC = () => {
  const suggestions = [
    {
      id: '1',
      name: 'Jennifer Liu',
      title: 'Product Manager at Meta',
      avatar: 'https://images.pexels.com/photos/3785424/pexels-photo-3785424.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      mutualConnections: 12
    },
    {
      id: '2',
      name: 'Michael Torres',
      title: 'Senior Developer at Netflix',
      avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      mutualConnections: 8
    },
    {
      id: '3',
      name: 'Emily Watson',
      title: 'Design Lead at Figma',
      avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      mutualConnections: 15
    }
  ];

  const jobRecommendations = [
    {
      id: '1',
      title: 'Senior Product Designer',
      company: 'Stripe',
      location: 'San Francisco, CA',
      logo: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop'
    },
    {
      id: '2',
      title: 'UX Research Manager',
      company: 'Adobe',
      location: 'Remote',
      logo: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop'
    }
  ];

  return (
    <div className="w-80 space-y-4">
      {/* People You May Know */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-medium text-gray-900">People you may know</h3>
        </div>
        
        <div className="divide-y divide-gray-100">
          {suggestions.map((person) => (
            <div key={person.id} className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={person.avatar}
                    alt={person.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 hover:text-primary-600 cursor-pointer">
                      {person.name}
                    </h4>
                    <p className="text-sm text-gray-600">{person.title}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {person.mutualConnections} mutual connections
                    </p>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex space-x-2 mt-3">
                <button className="flex-1 px-4 py-1.5 border border-primary-600 text-primary-600 rounded-full text-sm font-medium hover:bg-primary-50 transition-colors">
                  Connect
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-4 border-t border-gray-100">
          <button className="text-sm text-gray-600 hover:text-primary-600 font-medium transition-colors">
            Show all recommendations
          </button>
        </div>
      </div>

      {/* Job Recommendations */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-medium text-gray-900">Recommended for you</h3>
        </div>
        
        <div className="divide-y divide-gray-100">
          {jobRecommendations.map((job) => (
            <div key={job.id} className="p-4 hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                  <Building className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 hover:text-primary-600">
                    {job.title}
                  </h4>
                  <p className="text-sm text-gray-600">{job.company}</p>
                  <p className="text-xs text-gray-500 mt-1">{job.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-4 border-t border-gray-100">
          <button className="text-sm text-gray-600 hover:text-primary-600 font-medium transition-colors">
            Show all job recommendations
          </button>
        </div>
      </div>

      {/* LinkedIn News */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-medium text-gray-900">LinkedIn News</h3>
        </div>
        
        <div className="p-4 space-y-3">
          {[
            'Tech layoffs continue to impact industry',
            'Remote work policies evolving in 2024',
            'AI skills in highest demand',
            'Startup funding reaches new milestone'
          ].map((headline, index) => (
            <button
              key={index}
              className="block text-left text-sm text-gray-800 hover:text-primary-600 transition-colors"
            >
              • {headline}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;