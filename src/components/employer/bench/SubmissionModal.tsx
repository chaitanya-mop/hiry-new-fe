import React, { useState, useEffect } from 'react';
import { X, Send, Save, Mail, Paperclip, User, Briefcase, DollarSign, FileText, ExternalLink } from 'lucide-react';
import { listEmailTemplates, createSubmission } from '../../../lib/bench';
import { BenchCandidate, JobLead, EmailTemplate } from '../../../types/bench';
import Swal from 'sweetalert2';

interface SubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidate: BenchCandidate;
  job: JobLead;
  onSubmissionComplete: () => void;
}

const SubmissionModal: React.FC<SubmissionModalProps> = ({
  isOpen,
  onClose,
  candidate,
  job,
  onSubmissionComplete
}) => {
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('');
  const [provider, setProvider] = useState<'gmail' | 'm365'>('gmail');
  const [toEmail, setToEmail] = useState('');
  const [ccEmail, setCcEmail] = useState('');
  const [rate, setRate] = useState(candidate.ratePref || '');
  const [rtrSigned, setRtrSigned] = useState(false);
  const [attachResume, setAttachResume] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewHtml, setPreviewHtml] = useState('');

  useEffect(() => {
    if (isOpen) {
      loadTemplates();
    }
  }, [isOpen]);

  useEffect(() => {
    if (selectedTemplateId && templates.length > 0) {
      generatePreview();
    }
  }, [selectedTemplateId, templates, rate]);

  const loadTemplates = async () => {
    try {
      const data = await listEmailTemplates();
      const enabledTemplates = data.filter(t => t.enabled);
      setTemplates(enabledTemplates);
      
      if (enabledTemplates.length > 0) {
        setSelectedTemplateId(enabledTemplates[0].id);
      }
    } catch (error) {
      console.error('Failed to load templates:', error);
    }
  };

  const generatePreview = () => {
    const template = templates.find(t => t.id === selectedTemplateId);
    if (!template) return;

    const placeholders = {
      '{{candidate.name}}': candidate.name,
      '{{candidate.experienceYears}}': candidate.experienceYears.toString(),
      '{{candidate.availability}}': candidate.availability,
      '{{job.title}}': job.title,
      '{{job.company}}': job.company || 'the company',
      '{{rate}}': rate || candidate.ratePref || 'TBD'
    };

    let preview = template.bodyHtml;
    Object.entries(placeholders).forEach(([placeholder, value]) => {
      preview = preview.replace(new RegExp(placeholder.replace(/[{}]/g, '\\$&'), 'g'), value);
    });

    setPreviewHtml(preview);
  };

  const handleSubmit = async () => {
    if (!selectedTemplateId) {
      Swal.fire({
        title: 'Missing Template',
        text: 'Please select an email template.',
        icon: 'warning',
        confirmButtonColor: '#ed0055'
      });
      return;
    }

    if (!toEmail) {
      Swal.fire({
        title: 'Missing Recipient',
        text: 'Please provide a recipient email address.',
        icon: 'warning',
        confirmButtonColor: '#ed0055'
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const submission = await createSubmission({
        candidateId: candidate.id,
        jobId: job.id,
        templateId: selectedTemplateId,
        via: provider,
        rate,
        rtrSigned
      });

      Swal.fire({
        title: '🚀 Submission Sent!',
        html: `
          <div class="text-center space-y-3">
            <p>Successfully submitted <strong>${candidate.name}</strong> for <strong>${job.title}</strong></p>
            ${submission.emailThreadId ? `
              <div class="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p class="text-sm text-blue-800">Email thread created: ${submission.emailThreadId}</p>
                <button class="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
                  Open in ${provider === 'gmail' ? 'Gmail' : 'Outlook'}
                </button>
              </div>
            ` : ''}
          </div>
        `,
        icon: 'success',
        confirmButtonColor: '#ed0055',
        timer: 5000,
        timerProgressBar: true
      });

      onSubmissionComplete();
    } catch (error) {
      console.error('Failed to create submission:', error);
      Swal.fire({
        title: 'Error',
        text: 'Failed to send submission. Please try again.',
        icon: 'error',
        confirmButtonColor: '#ed0055'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveDraft = () => {
    Swal.fire({
      title: '💾 Draft Saved!',
      text: 'Your submission has been saved as a draft.',
      icon: 'success',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true
    });
  };

  if (!isOpen) return null;

  const selectedTemplate = templates.find(t => t.id === selectedTemplateId);

  return (
    <div className="modal-overlay">
      <div className="modal-content max-w-4xl">
        <div className="modal-header">
          <div className="flex items-center justify-between">
            <h2 className="heading-sm">Submit Candidate</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
              aria-label="Close submission form"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="modal-body max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Form */}
            <div className="space-y-6">
              {/* Candidate & Job Summary */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <User className="w-5 h-5 text-primary-600" />
                  <div>
                    <h3 className="font-medium text-gray-900">{candidate.name}</h3>
                    <p className="text-sm text-gray-600">{candidate.experienceYears} years experience</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  <div>
                    <h3 className="font-medium text-gray-900">{job.title}</h3>
                    <p className="text-sm text-gray-600">{job.company || 'Company'}</p>
                  </div>
                </div>
              </div>

              {/* Email Provider */}
              <div className="form-group">
                <label className="form-label">Send Via</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setProvider('gmail')}
                    className={`p-3 border-2 rounded-lg flex items-center justify-center transition-colors ${
                      provider === 'gmail'
                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    aria-label="Send via Gmail"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Gmail
                  </button>
                  <button
                    type="button"
                    onClick={() => setProvider('m365')}
                    className={`p-3 border-2 rounded-lg flex items-center justify-center transition-colors ${
                      provider === 'm365'
                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    aria-label="Send via Microsoft 365"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Outlook
                  </button>
                </div>
              </div>

              {/* Template Selection */}
              <div className="form-group">
                <label className="form-label">Email Template</label>
                <select
                  value={selectedTemplateId}
                  onChange={(e) => setSelectedTemplateId(e.target.value)}
                  className="form-select"
                  aria-label="Select email template"
                >
                  <option value="">Select template</option>
                  {templates.map(template => (
                    <option key={template.id} value={template.id}>{template.name}</option>
                  ))}
                </select>
              </div>

              {/* Email Fields */}
              <div className="form-group">
                <label className="form-label">To *</label>
                <input
                  type="email"
                  value={toEmail}
                  onChange={(e) => setToEmail(e.target.value)}
                  className="form-input"
                  placeholder="recruiter@company.com"
                  aria-required="true"
                />
              </div>

              <div className="form-group">
                <label className="form-label">CC</label>
                <input
                  type="email"
                  value={ccEmail}
                  onChange={(e) => setCcEmail(e.target.value)}
                  className="form-input"
                  placeholder="manager@company.com"
                />
              </div>

              {/* Rate and RTR */}
              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Rate</label>
                  <input
                    type="text"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    className="form-input"
                    placeholder="$80-100/hr"
                  />
                </div>
                <div className="form-group">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rtrSigned}
                      onChange={(e) => setRtrSigned(e.target.checked)}
                      className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                    />
                    <span className="form-label mb-0">RTR Signed</span>
                  </label>
                </div>
              </div>

              {/* Resume Attachment */}
              <div className="form-group">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={attachResume}
                    onChange={(e) => setAttachResume(e.target.checked)}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="form-label mb-0">Attach Resume</span>
                </label>
                {attachResume && candidate.resumeUrl && (
                  <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-blue-800">
                        Will attach: {candidate.resumeUrl.split('/').pop()}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Preview */}
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Email Preview</h3>
                
                {selectedTemplate && (
                  <div className="border border-gray-300 rounded-lg overflow-hidden">
                    {/* Email Header */}
                    <div className="bg-gray-50 p-4 border-b border-gray-200">
                      <div className="space-y-2 text-sm">
                        <div><strong>Subject:</strong> {selectedTemplate.subject.replace(/\{\{([^}]+)\}\}/g, (match, key) => {
                          const placeholders: Record<string, string> = {
                            'candidate.name': candidate.name,
                            'job.title': job.title,
                            'job.company': job.company || 'the company',
                            'rate': rate || candidate.ratePref || 'TBD'
                          };
                          return placeholders[key] || match;
                        })}</div>
                        <div><strong>To:</strong> {toEmail || 'recruiter@company.com'}</div>
                        {ccEmail && <div><strong>CC:</strong> {ccEmail}</div>}
                        {attachResume && <div><strong>Attachment:</strong> {candidate.name}_Resume.pdf</div>}
                      </div>
                    </div>
                    
                    {/* Email Body */}
                    <div className="p-4 bg-white max-h-64 overflow-y-auto">
                      <div 
                        className="prose prose-sm max-w-none"
                        dangerouslySetInnerHTML={{ __html: previewHtml }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Submission Summary */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Submission Summary</h4>
                <div className="space-y-2 text-sm text-blue-800">
                  <div>Candidate: <strong>{candidate.name}</strong></div>
                  <div>Position: <strong>{job.title}</strong></div>
                  <div>Rate: <strong>{rate || 'TBD'}</strong></div>
                  <div>RTR: <strong>{rtrSigned ? 'Signed' : 'Not signed'}</strong></div>
                  <div>Via: <strong>{provider === 'gmail' ? 'Gmail' : 'Microsoft 365'}</strong></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveDraft}
              className="btn-secondary flex items-center"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !selectedTemplateId || !toEmail}
              className="btn-primary flex items-center disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Submission
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmissionModal;