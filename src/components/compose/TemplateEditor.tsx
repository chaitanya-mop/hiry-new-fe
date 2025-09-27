import React, { useState } from 'react';
import { Edit, Copy, Eye, Zap } from 'lucide-react';
import { Template } from '@/types/smartPush';
import CustomSelect from '../common/CustomSelect';

interface TemplateEditorProps {
  templates: Template[];
  onTemplatesChange: (templates: Template[]) => void;
}

const TemplateEditor: React.FC<TemplateEditorProps> = ({ templates, onTemplatesChange }) => {
  const [activeVariant, setActiveVariant] = useState<'A' | 'B'>('A');
  const [showPreview, setShowPreview] = useState(false);

  const tokens = [
    { token: '{candidate_name}', description: 'Your full name' },
    { token: '{role}', description: 'Your job title' },
    { token: '{state}', description: 'Target state' },
    { token: '{city}', description: 'Target city' },
    { token: '{zip}', description: 'Target ZIP code' },
    { token: '{skills}', description: 'Your key skills' },
    { token: '{experience}', description: 'Years of experience' },
    { token: '{portfolio_url}', description: 'Portfolio/LinkedIn URL' },
    { token: '{recruiter_name}', description: 'Recruiter\'s name' }
  ];

  const currentTemplate = templates.find(t => t.variant === activeVariant) || templates[0];

  const variantOptions = [
    { value: 'A', label: 'Variant A' },
    { value: 'B', label: 'Variant B' }
  ];

  const handleTemplateChange = (field: 'subject' | 'body', value: string) => {
    const updatedTemplates = templates.map(template => 
      template.variant === activeVariant 
        ? { ...template, [field]: value }
        : template
    );
    onTemplatesChange(updatedTemplates);
  };

  const insertToken = (token: string, field: 'subject' | 'body') => {
    const currentValue = field === 'subject' ? currentTemplate.subject : currentTemplate.body;
    const newValue = currentValue + token;
    handleTemplateChange(field, newValue);
  };

  const previewTemplate = (template: Template) => {
    const mockData = {
      '{candidate_name}': 'Sarah Johnson',
      '{role}': 'Senior Product Designer',
      '{state}': 'California',
      '{city}': 'San Francisco',
      '{zip}': '94102',
      '{skills}': 'React, Figma, User Research',
      '{experience}': '8',
      '{portfolio_url}': 'https://sarahjohnson.design',
      '{recruiter_name}': 'Alex Chen'
    };

    let subject = template.subject;
    let body = template.body;

    Object.entries(mockData).forEach(([token, value]) => {
      subject = subject.replace(new RegExp(token.replace(/[{}]/g, '\\$&'), 'g'), value);
      body = body.replace(new RegExp(token.replace(/[{}]/g, '\\$&'), 'g'), value);
    });

    return { subject, body };
  };

  return (
    <div className="bg-white border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Message Template</h3>
        <button
          onClick={() => setShowPreview(!showPreview)}
          className="flex items-center space-x-2 px-3 py-1 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <Eye className="w-4 h-4" />
          <span>{showPreview ? 'Hide' : 'Show'} Preview</span>
        </button>
      </div>

      {/* A/B Variant Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 mb-6">
        <button
          onClick={() => setActiveVariant('A')}
          className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
            activeVariant === 'A'
              ? 'bg-white text-primary-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Variant A
        </button>
        <button
          onClick={() => setActiveVariant('B')}
          className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
            activeVariant === 'B'
              ? 'bg-white text-primary-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Variant B
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Template Editor */}
        <div className="lg:col-span-2 space-y-4">
          {/* Subject Line */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subject Line
            </label>
            <input
              type="text"
              value={currentTemplate?.subject || ''}
              onChange={(e) => handleTemplateChange('subject', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Enter subject line..."
            />
          </div>

          {/* Message Body */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message Body
            </label>
            <textarea
              value={currentTemplate?.body || ''}
              onChange={(e) => handleTemplateChange('body', e.target.value)}
              rows={12}
              className="template-editor"
              placeholder="Compose your message..."
            />
          </div>

          {/* Preview */}
          {showPreview && currentTemplate && (
            <div className="border border-gray-300 p-4 bg-gray-50">
              <h4 className="font-medium text-gray-900 mb-3">Preview (with sample data)</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-600">Subject:</label>
                  <p className="font-medium text-gray-900">{previewTemplate(currentTemplate).subject}</p>
                </div>
                <div>
                  <label className="text-xs text-gray-600">Body:</label>
                  <div className="text-sm text-gray-800 whitespace-pre-wrap">
                    {previewTemplate(currentTemplate).body}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Token Helper */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Available Tokens</h4>
          <div className="space-y-2">
            {tokens.map((tokenInfo) => (
              <div
                key={tokenInfo.token}
                className="p-2 border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <code className="text-xs font-mono text-primary-600 bg-primary-50 px-1">
                      {tokenInfo.token}
                    </code>
                    <p className="text-xs text-gray-600 mt-1">{tokenInfo.description}</p>
                  </div>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => insertToken(tokenInfo.token, 'subject')}
                      className="p-1 text-gray-400 hover:text-primary-600 transition-colors"
                      title="Insert into subject"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => insertToken(tokenInfo.token, 'body')}
                      className="p-1 text-gray-400 hover:text-primary-600 transition-colors"
                      title="Insert into body"
                    >
                      <Edit className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-blue-50 border border-blue-200">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Pro Tip</span>
            </div>
            <p className="text-xs text-blue-800 mt-1">
              Use A/B testing to compare different message approaches and optimize your response rates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateEditor;