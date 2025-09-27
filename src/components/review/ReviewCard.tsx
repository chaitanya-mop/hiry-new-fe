import React from 'react';
import { MapPin, Users, Filter, Mail, Clock, Shield } from 'lucide-react';
import { Selection, Filters, Template, Throttle, Compliance } from '@/types/smartPush';

interface ReviewCardProps {
  selection: Selection;
  filters: Filters;
  templates: Template[];
  channels: { email: boolean; ats: boolean; inmail: boolean };
  throttle: Throttle;
  compliance: Compliance;
  audienceSize: number;
  dedupeCount: number;
  suppressedCount: number;
  cityNames: Record<string, string>;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  selection,
  filters,
  templates,
  channels,
  throttle,
  compliance,
  audienceSize,
  dedupeCount,
  suppressedCount,
  cityNames
}) => {
  const activeChannels = Object.entries(channels).filter(([_, active]) => active).map(([name]) => name);
  const finalAudienceSize = audienceSize - dedupeCount - suppressedCount;

  return (
    <div className="space-y-6">
      {/* Campaign Summary */}
      <div className="bg-white border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign Summary</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Targeting */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <MapPin className="w-4 h-4 text-primary-600" />
              <h4 className="font-medium text-gray-900">Targeting</h4>
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-600">States:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {selection.states.join(', ') || 'None'}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Cities:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {selection.cities.length > 0 
                    ? `${selection.cities.length} specific cities`
                    : selection.states.length > 0 
                      ? 'All cities in selected states'
                      : 'None'
                  }
                </span>
              </div>
              <div>
                <span className="text-gray-600">ZIP Codes:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {selection.zips.length > 0 
                    ? `${selection.zips.length} specific ZIPs`
                    : selection.cities.length > 0 || selection.states.length > 0
                      ? 'All ZIPs in selected areas'
                      : 'None'
                  }
                </span>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <Filter className="w-4 h-4 text-blue-600" />
              <h4 className="font-medium text-gray-900">Filters Applied</h4>
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-600">Industry:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {filters.industry?.join(', ') || 'All industries'}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Roles:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {filters.role?.join(', ') || 'All roles'}
                </span>
              </div>
              <div>
                <span className="text-gray-600">Experience:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {filters.minExp || 0} - {filters.maxExp || 50} years
                </span>
              </div>
              <div>
                <span className="text-gray-600">Work Mode:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {filters.workMode || 'Any'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Audience Size */}
      <div className="bg-white border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Users className="w-4 h-4 text-green-600" />
          <h4 className="font-medium text-gray-900">Audience Analysis</h4>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 border border-blue-200">
            <div className="text-2xl font-bold text-blue-600">{audienceSize.toLocaleString()}</div>
            <div className="text-sm text-blue-800">Total Found</div>
          </div>
          <div className="text-center p-4 bg-orange-50 border border-orange-200">
            <div className="text-2xl font-bold text-orange-600">{dedupeCount.toLocaleString()}</div>
            <div className="text-sm text-orange-800">Duplicates</div>
          </div>
          <div className="text-center p-4 bg-red-50 border border-red-200">
            <div className="text-2xl font-bold text-red-600">{suppressedCount.toLocaleString()}</div>
            <div className="text-sm text-red-800">Suppressed</div>
          </div>
          <div className="text-center p-4 bg-green-50 border border-green-200">
            <div className="text-2xl font-bold text-green-600">{finalAudienceSize.toLocaleString()}</div>
            <div className="text-sm text-green-800">Final Target</div>
          </div>
        </div>
      </div>

      {/* Message Templates */}
      <div className="bg-white border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Mail className="w-4 h-4 text-purple-600" />
          <h4 className="font-medium text-gray-900">Message Templates</h4>
        </div>
        
        <div className="space-y-4">
          {templates.map((template, index) => (
            <div key={index} className="border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">Variant {template.variant}</span>
                <span className="text-xs text-gray-500">
                  {activeChannels.length > 1 ? '50% split' : '100% traffic'}
                </span>
              </div>
              <div className="space-y-2">
                <div>
                  <span className="text-xs text-gray-600">Subject:</span>
                  <p className="text-sm text-gray-900 font-medium">{template.subject}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-600">Preview:</span>
                  <p className="text-sm text-gray-700 line-clamp-2">
                    {template.body.substring(0, 100)}...
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Throttle & Compliance */}
      <div className="bg-white border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Shield className="w-4 h-4 text-green-600" />
          <h4 className="font-medium text-gray-900">Delivery Settings</h4>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Rate Limits</h5>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Daily cap:</span>
                <span className="font-medium text-gray-900">{throttle.dailyCap} messages</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Per domain/hour:</span>
                <span className="font-medium text-gray-900">{throttle.perDomainPerHour} messages</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cooldown:</span>
                <span className="font-medium text-gray-900">{throttle.cooldownDays} days</span>
              </div>
            </div>
          </div>
          
          <div>
            <h5 className="font-medium text-gray-900 mb-2">Compliance</h5>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">CAN-SPAM footer:</span>
                <span className={`font-medium ${compliance.canSpamFooter ? 'text-green-600' : 'text-red-600'}`}>
                  {compliance.canSpamFooter ? 'Enabled' : 'Disabled'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Suppression list:</span>
                <span className={`font-medium ${compliance.useSuppressionList ? 'text-green-600' : 'text-red-600'}`}>
                  {compliance.useSuppressionList ? 'Enabled' : 'Disabled'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Estimated Timeline */}
      <div className="bg-blue-50 border border-blue-200 p-4">
        <div className="flex items-center space-x-2 mb-2">
          <Clock className="w-4 h-4 text-blue-600" />
          <span className="font-medium text-blue-900">Estimated Timeline</span>
        </div>
        <p className="text-sm text-blue-800">
          With current throttle settings, this campaign will complete in approximately{' '}
          <span className="font-medium">
            {Math.ceil(finalAudienceSize / throttle.dailyCap)} days
          </span>
        </p>
      </div>
    </div>
  );
};

export default ReviewCard;