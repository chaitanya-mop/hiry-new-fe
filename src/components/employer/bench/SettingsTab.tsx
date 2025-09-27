import React, { useState, useEffect } from 'react';
import { Save, Edit, Trash2, Plus, Mail, Settings, Globe, Clock, X } from 'lucide-react';
import { listEmailTemplates, updateEmailTemplate } from '../../../lib/bench';
import { EmailTemplate } from '../../../types/bench';
import Swal from 'sweetalert2';

const SettingsTab: React.FC = () => {
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingTemplate, setEditingTemplate] = useState<EmailTemplate | null>(null);
  const [scraperSettings, setScraperSettings] = useState({
    regions: ['US', 'CA'],
    frequency: 'daily',
    sources: ['indeed', 'linkedin', 'dice']
  });
  const [defaultSettings, setDefaultSettings] = useState({
    defaultRate: '$80-100/hr',
    rtrRequired: true,
    autoFollowUp: true,
    followUpDays: 3
  });

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = async () => {
    try {
      const data = await listEmailTemplates();
      setTemplates(data);
    } catch (error) {
      console.error('Failed to load templates:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleTemplate = async (template: EmailTemplate) => {
    try {
      const updated = await updateEmailTemplate(template.id, { enabled: !template.enabled });
      setTemplates(prev => prev.map(t => t.id === updated.id ? updated : t));

      Swal.fire({
        title: updated.enabled ? '✅ Template Enabled!' : '⏸️ Template Disabled!',
        text: `${updated.name} has been ${updated.enabled ? 'enabled' : 'disabled'}.`,
        icon: 'success',
        confirmButtonColor: '#ed0055',
        timer: 3000,
        timerProgressBar: true
      });
    } catch (error) {
      console.error('Failed to update template:', error);
      Swal.fire({
        title: 'Error',
        text: 'Failed to update template. Please try again.',
        icon: 'error',
        confirmButtonColor: '#ed0055'
      });
    }
  };

  const handleEditTemplate = (template: EmailTemplate) => {
    setEditingTemplate({ ...template });
  };

  const handleSaveTemplate = async () => {
    if (!editingTemplate) return;

    try {
      const updated = await updateEmailTemplate(editingTemplate.id, editingTemplate);
      setTemplates(prev => prev.map(t => t.id === updated.id ? updated : t));
      setEditingTemplate(null);

      Swal.fire({
        title: '✅ Template Updated!',
        text: `${updated.name} has been updated successfully.`,
        icon: 'success',
        confirmButtonColor: '#ed0055',
        timer: 3000,
        timerProgressBar: true
      });
    } catch (error) {
      console.error('Failed to save template:', error);
      Swal.fire({
        title: 'Error',
        text: 'Failed to save template. Please try again.',
        icon: 'error',
        confirmButtonColor: '#ed0055'
      });
    }
  };

  const handleSaveScraperSettings = () => {
    Swal.fire({
      title: '⚙️ Settings Saved!',
      text: 'Scraper settings have been updated successfully.',
      icon: 'success',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true
    });
  };

  const handleSaveDefaults = () => {
    Swal.fire({
      title: '💾 Defaults Saved!',
      text: 'Default settings have been updated successfully.',
      icon: 'success',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Email Templates */}
      <div className="card-elevated">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="heading-md">Email Templates</h2>
              <p className="text-body">Manage your submission email templates</p>
            </div>
            <button className="btn-primary flex items-center">
              <Plus className="w-4 h-4 mr-2" />
              New Template
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {templates.map((template) => (
              <div key={template.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-primary-600" />
                    <div>
                      <h3 className="font-medium text-gray-900">{template.name}</h3>
                      <p className="text-sm text-gray-600">{template.subject}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={template.enabled}
                        onChange={() => handleToggleTemplate(template)}
                        className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <span className="text-sm text-gray-700">Enabled</span>
                    </label>
                    <button
                      onClick={() => handleEditTemplate(template)}
                      className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                      aria-label={`Edit ${template.name} template`}
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-3">
                  <div 
                    className="text-sm text-gray-700 line-clamp-3"
                    dangerouslySetInnerHTML={{ 
                      __html: template.bodyHtml.replace(/<[^>]*>/g, '').substring(0, 200) + '...'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scraper Settings */}
      <div className="card-elevated p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Globe className="w-5 h-5 text-blue-600" />
          <h3 className="heading-sm">Job Scraper Settings</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="form-label">Target Regions</label>
            <div className="space-y-2">
              {['US', 'CA', 'UK', 'EU'].map(region => (
                <label key={region} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={scraperSettings.regions.includes(region)}
                    onChange={(e) => {
                      const regions = e.target.checked
                        ? [...scraperSettings.regions, region]
                        : scraperSettings.regions.filter(r => r !== region);
                      setScraperSettings(prev => ({ ...prev, regions }));
                    }}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">{region}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="form-label">Scraping Frequency</label>
            <select
              value={scraperSettings.frequency}
              onChange={(e) => setScraperSettings(prev => ({ ...prev, frequency: e.target.value }))}
              className="form-select"
              aria-label="Scraping frequency"
            >
              <option value="hourly">Every Hour</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="form-label">Job Sources</label>
            <div className="flex flex-wrap gap-2">
              {['indeed', 'linkedin', 'dice', 'monster', 'glassdoor'].map(source => (
                <label key={source} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={scraperSettings.sources.includes(source)}
                    onChange={(e) => {
                      const sources = e.target.checked
                        ? [...scraperSettings.sources, source]
                        : scraperSettings.sources.filter(s => s !== source);
                      setScraperSettings(prev => ({ ...prev, sources }));
                    }}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700 capitalize">{source}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <button
            onClick={handleSaveScraperSettings}
            className="btn-primary flex items-center"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Scraper Settings
          </button>
        </div>
      </div>

      {/* Default Settings */}
      <div className="card-elevated p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Settings className="w-5 h-5 text-purple-600" />
          <h3 className="heading-sm">Default Settings</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="form-group">
            <label className="form-label">Default Rate Range</label>
            <input
              type="text"
              value={defaultSettings.defaultRate}
              onChange={(e) => setDefaultSettings(prev => ({ ...prev, defaultRate: e.target.value }))}
              className="form-input"
              placeholder="$80-100/hr"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Auto Follow-up (days)</label>
            <input
              type="number"
              min="1"
              max="30"
              value={defaultSettings.followUpDays}
              onChange={(e) => setDefaultSettings(prev => ({ ...prev, followUpDays: parseInt(e.target.value) || 3 }))}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={defaultSettings.rtrRequired}
                onChange={(e) => setDefaultSettings(prev => ({ ...prev, rtrRequired: e.target.checked }))}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="form-label mb-0">Require RTR by default</span>
            </label>
          </div>

          <div className="form-group">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={defaultSettings.autoFollowUp}
                onChange={(e) => setDefaultSettings(prev => ({ ...prev, autoFollowUp: e.target.checked }))}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="form-label mb-0">Enable auto follow-up</span>
            </label>
          </div>
        </div>

        <div className="mt-6">
          <button
            onClick={handleSaveDefaults}
            className="btn-primary flex items-center"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Default Settings
          </button>
        </div>
      </div>

      {/* Edit Template Modal */}
      {editingTemplate && (
        <div className="modal-overlay">
          <div className="modal-content max-w-4xl">
            <div className="modal-header">
              <div className="flex items-center justify-between">
                <h2 className="heading-sm">Edit Email Template</h2>
                <button
                  onClick={() => setEditingTemplate(null)}
                  className="text-gray-400 hover:text-gray-600"
                  aria-label="Close template editor"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="modal-body">
              <div className="space-y-4">
                <div className="form-group">
                  <label className="form-label">Template Name</label>
                  <input
                    type="text"
                    value={editingTemplate.name}
                    onChange={(e) => setEditingTemplate(prev => prev ? ({ ...prev, name: e.target.value }) : null)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Subject Line</label>
                  <input
                    type="text"
                    value={editingTemplate.subject}
                    onChange={(e) => setEditingTemplate(prev => prev ? ({ ...prev, subject: e.target.value }) : null)}
                    className="form-input"
                    placeholder="Use {{candidate.name}}, {{job.title}}, etc."
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Body (HTML)</label>
                  <textarea
                    value={editingTemplate.bodyHtml}
                    onChange={(e) => setEditingTemplate(prev => prev ? ({ ...prev, bodyHtml: e.target.value }) : null)}
                    rows={12}
                    className="form-textarea font-mono text-sm"
                    placeholder="Use placeholders like {{candidate.name}}, {{job.title}}, {{rate}}"
                  />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Available Placeholders</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm text-blue-800">
                    <div><code>{'{{candidate.name}}'}</code> - Candidate name</div>
                    <div><code>{'{{candidate.experienceYears}}'}</code> - Years of experience</div>
                    <div><code>{'{{candidate.availability}}'}</code> - Availability status</div>
                    <div><code>{'{{job.title}}'}</code> - Job title</div>
                    <div><code>{'{{job.company}}'}</code> - Company name</div>
                    <div><code>{'{{rate}}'}</code> - Rate information</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <div className="flex space-x-3">
                <button
                  onClick={() => setEditingTemplate(null)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveTemplate}
                  className="flex-1 btn-primary flex items-center justify-center"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsTab;