import React from 'react';
import { Clock, Shield, AlertTriangle } from 'lucide-react';
import { Throttle, Compliance } from '@/types/smartPush';

interface ThrottleSettingsProps {
  throttle: Throttle;
  compliance: Compliance;
  onThrottleChange: (throttle: Throttle) => void;
  onComplianceChange: (compliance: Compliance) => void;
}

const ThrottleSettings: React.FC<ThrottleSettingsProps> = ({
  throttle,
  compliance,
  onThrottleChange,
  onComplianceChange
}) => {
  return (
    <div className="bg-white border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Throttle & Compliance</h3>

      <div className="space-y-6">
        {/* Throttle Settings */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="w-5 h-5 text-blue-600" />
            <h4 className="font-medium text-gray-900">Rate Limiting</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Daily Cap
              </label>
              <input
                type="number"
                min="1"
                max="1000"
                value={throttle.dailyCap}
                onChange={(e) => onThrottleChange({
                  ...throttle,
                  dailyCap: parseInt(e.target.value) || 150
                })}
                className="throttle-input"
              />
              <p className="text-xs text-gray-500 mt-1">Max messages per day</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Per Domain/Hour
              </label>
              <input
                type="number"
                min="1"
                max="100"
                value={throttle.perDomainPerHour}
                onChange={(e) => onThrottleChange({
                  ...throttle,
                  perDomainPerHour: parseInt(e.target.value) || 20
                })}
                className="throttle-input"
              />
              <p className="text-xs text-gray-500 mt-1">Rate per company domain</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cooldown (days)
              </label>
              <input
                type="number"
                min="1"
                max="30"
                value={throttle.cooldownDays}
                onChange={(e) => onThrottleChange({
                  ...throttle,
                  cooldownDays: parseInt(e.target.value) || 7
                })}
                className="throttle-input"
              />
              <p className="text-xs text-gray-500 mt-1">Wait before re-contacting</p>
            </div>
          </div>
        </div>

        {/* Compliance Settings */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Shield className="w-5 h-5 text-green-600" />
            <h4 className="font-medium text-gray-900">Compliance</h4>
          </div>
          
          <div className="space-y-4">
            <label className="flex items-center justify-between p-3 border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
              <div>
                <span className="font-medium text-gray-900">CAN-SPAM Footer</span>
                <p className="text-sm text-gray-600">Include required opt-out footer</p>
              </div>
              <input
                type="checkbox"
                checked={compliance.canSpamFooter}
                onChange={(e) => onComplianceChange({
                  ...compliance,
                  canSpamFooter: e.target.checked
                })}
                className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
              />
            </label>
            
            <label className="flex items-center justify-between p-3 border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
              <div>
                <span className="font-medium text-gray-900">Use Suppression List</span>
                <p className="text-sm text-gray-600">Exclude opted-out contacts</p>
              </div>
              <input
                type="checkbox"
                checked={compliance.useSuppressionList}
                onChange={(e) => onComplianceChange({
                  ...compliance,
                  useSuppressionList: e.target.checked
                })}
                className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
              />
            </label>
          </div>
        </div>

        {/* Compliance Warning */}
        <div className="p-4 bg-orange-50 border border-orange-200">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-medium text-orange-900">Compliance Notice</span>
          </div>
          <p className="text-xs text-orange-800 mt-1">
            Ensure your outreach complies with CAN-SPAM Act and local regulations. 
            Always provide clear opt-out mechanisms and respect suppression lists.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ThrottleSettings;