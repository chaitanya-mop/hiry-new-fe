import React from 'react';
import { Mail, Database, MessageSquare, Info } from 'lucide-react';

interface ChannelTogglesProps {
  channels: {
    email: boolean;
    ats: boolean;
    inmail: boolean;
  };
  onChannelsChange: (channels: { email: boolean; ats: boolean; inmail: boolean }) => void;
}

const ChannelToggles: React.FC<ChannelTogglesProps> = ({ channels, onChannelsChange }) => {
  const handleToggle = (channel: keyof typeof channels) => {
    onChannelsChange({
      ...channels,
      [channel]: !channels[channel]
    });
  };

  const channelOptions = [
    {
      key: 'email' as const,
      icon: Mail,
      title: 'Email Outreach',
      description: 'Direct email to recruiter inboxes',
      enabled: true,
      stats: '~35% open rate'
    },
    {
      key: 'ats' as const,
      icon: Database,
      title: 'ATS Integration',
      description: 'Submit directly to Applicant Tracking Systems',
      enabled: false,
      stats: 'Coming soon',
      tooltip: 'ATS integration will be available in the next release'
    },
    {
      key: 'inmail' as const,
      icon: MessageSquare,
      title: 'LinkedIn InMail',
      description: 'Professional LinkedIn messaging',
      enabled: false,
      stats: 'Premium feature',
      tooltip: 'LinkedIn InMail requires premium subscription'
    }
  ];

  return (
    <div className="bg-white border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribution Channels</h3>
      
      <div className="space-y-3">
        {channelOptions.map((option) => (
          <div key={option.key} className="channel-toggle">
            <div className="flex items-center space-x-4">
              <div className={`w-10 h-10 flex items-center justify-center ${
                option.enabled ? 'bg-primary-50' : 'bg-gray-100'
              }`}>
                <option.icon className={`w-5 h-5 ${
                  option.enabled ? 'text-primary-600' : 'text-gray-400'
                }`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h4 className={`font-medium ${
                    option.enabled ? 'text-gray-900' : 'text-gray-500'
                  }`}>
                    {option.title}
                  </h4>
                  {option.tooltip && (
                    <div className="relative group">
                      <Info className="w-4 h-4 text-gray-400 cursor-help" />
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                        {option.tooltip}
                      </div>
                    </div>
                  )}
                </div>
                <p className={`text-sm ${
                  option.enabled ? 'text-gray-600' : 'text-gray-400'
                }`}>
                  {option.description}
                </p>
                <p className={`text-xs mt-1 ${
                  option.enabled ? 'text-green-600' : 'text-gray-400'
                }`}>
                  {option.stats}
                </p>
              </div>
            </div>
            
            <div className="flex items-center">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={channels[option.key]}
                  onChange={() => option.enabled && handleToggle(option.key)}
                  disabled={!option.enabled}
                  className="sr-only peer"
                />
                <div className={`relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:h-5 after:w-5 after:transition-all ${
                  option.enabled
                    ? 'peer-checked:bg-primary-600 cursor-pointer'
                    : 'opacity-50 cursor-not-allowed'
                }`}></div>
              </label>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200">
        <div className="flex items-center space-x-2">
          <Info className="w-4 h-4 text-yellow-600" />
          <span className="text-sm font-medium text-yellow-900">Channel Recommendations</span>
        </div>
        <p className="text-xs text-yellow-800 mt-1">
          Email outreach typically has the highest response rate for direct recruiter contact. 
          ATS and LinkedIn InMail features are coming soon.
        </p>
      </div>
    </div>
  );
};


export default ChannelToggles