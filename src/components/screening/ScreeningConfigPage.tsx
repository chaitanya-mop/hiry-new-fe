import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Save, Send, Eye } from 'lucide-react';
import { getScreening, getSkillsSuggestions } from '../../lib/api';
import { Screening, Skill } from '../../types/screening';
import SkillTable from './SkillTable';
import AddSkillDrawer from './AddSkillDrawer';
import QuestionPicker from './QuestionPicker';
import LiveScoreCard from './LiveScoreCard';
import Swal from 'sweetalert2';

interface ScreeningConfigPageProps {
  screeningId: string;
  onBack: () => void;
  onGoLive: (screeningId: string) => void;
}

const ScreeningConfigPage: React.FC<ScreeningConfigPageProps> = ({ 
  screeningId, 
  onBack, 
  onGoLive 
}) => {
  const [screening, setScreening] = useState<Screening | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [selectedQuestions, setSelectedQuestions] = useState<Record<string, string[]>>({});
  const [isAddSkillOpen, setIsAddSkillOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadScreening();
    loadSuggestedSkills();
  }, [screeningId]);

  const loadScreening = async () => {
    try {
      const data = await getScreening(screeningId);
      if (data) {
        setScreening(data);
        setSkills(data.skills);
      }
    } catch (error) {
      console.error('Failed to load screening:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadSuggestedSkills = async () => {
    try {
      const suggestedSkills = await getSkillsSuggestions();
      if (skills.length === 0) {
        setSkills(suggestedSkills);
      }
    } catch (error) {
      console.error('Failed to load suggested skills:', error);
    }
  };

  const handleUpdateSkill = (skillId: string, updates: Partial<Skill>) => {
    setSkills(prev => prev.map(skill => 
      skill.id === skillId ? { ...skill, ...updates } : skill
    ));
  };

  const handleDeleteSkill = (skillId: string) => {
    setSkills(prev => prev.filter(skill => skill.id !== skillId));
    setSelectedQuestions(prev => {
      const updated = { ...prev };
      delete updated[skillId];
      return updated;
    });
  };

  const handleAddSkill = (skill: Skill) => {
    setSkills(prev => [...prev, skill]);
    setIsAddSkillOpen(false);
  };

  const handleRebalance = () => {
    const totalSkills = skills.length;
    if (totalSkills === 0) return;
    
    const equalWeight = 100 / totalSkills;
    setSkills(prev => prev.map(skill => ({ ...skill, weight: equalWeight })));
  };

  const handleUpdateQuestions = (skillId: string, questionIds: string[]) => {
    setSelectedQuestions(prev => ({
      ...prev,
      [skillId]: questionIds
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate save
    setTimeout(() => {
      setIsSaving(false);
      Swal.fire({
        title: '💾 Assessment Saved!',
        text: 'Your assessment configuration has been saved successfully.',
        icon: 'success',
        confirmButtonText: 'Great!',
        confirmButtonColor: '#ed0055',
        timer: 3000,
        timerProgressBar: true,
        background: '#ffffff',
        borderRadius: '16px'
      });
    }, 1000);
  };

  const handleGoLive = () => {
    const totalWeight = skills.reduce((sum, skill) => sum + skill.weight, 0);
    const totalQuestions = Object.values(selectedQuestions).flat().length;
    
    if (Math.abs(totalWeight - 100) > 0.1) {
      Swal.fire({
        title: '⚖️ Weight Imbalance',
        text: 'Please ensure skill weights total exactly 100% before going live.',
        icon: 'warning',
        confirmButtonText: 'Fix Weights',
        confirmButtonColor: '#ed0055',
        background: '#ffffff',
        borderRadius: '16px'
      });
      return;
    }
    
    if (totalQuestions === 0) {
      Swal.fire({
        title: '❓ No Questions Added',
        text: 'Please add at least one question before going live with the assessment.',
        icon: 'warning',
        confirmButtonText: 'Add Questions',
        confirmButtonColor: '#ed0055',
        background: '#ffffff',
        borderRadius: '16px'
      });
      return;
    }
    
    onGoLive(screeningId);
  };

  const totalWeight = skills.reduce((sum, skill) => sum + skill.weight, 0);
  const questionCounts = {}; // Simplified for demo

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-64 bg-gray-200 rounded-2xl"></div>
          <div className="h-48 bg-gray-200 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  if (!screening) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Assessment Not Found</h2>
        <p className="text-gray-600 mb-6">The assessment you're looking for doesn't exist or has been deleted.</p>
        <button
          onClick={onBack}
          className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{screening.title}</h1>
            <p className="text-gray-600">{screening.clientName} • {screening.jobFunction}</p>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center"
          >
            {isSaving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600 mr-2"></div>
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Draft
              </>
            )}
          </button>
          <button
            onClick={handleGoLive}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium flex items-center"
          >
            <Send className="w-4 h-4 mr-2" />
            Go Live
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Skills Table */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Assessment Configuration</h2>
              <button
                onClick={() => setIsAddSkillOpen(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add New Skills
              </button>
            </div>
            
            <SkillTable
              skills={skills}
              onUpdateSkill={handleUpdateSkill}
              onDeleteSkill={handleDeleteSkill}
              onRebalance={handleRebalance}
              totalWeight={totalWeight}
            />
          </div>

          {/* Question Picker */}
          <QuestionPicker
            skills={skills}
            selectedQuestions={selectedQuestions}
            onUpdateQuestions={handleUpdateQuestions}
          />
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-1">
          <LiveScoreCard
            skills={skills}
            selectedQuestions={selectedQuestions}
            questionCounts={questionCounts}
          />
        </div>
      </div>

      {/* Add Skill Drawer */}
      <AddSkillDrawer
        isOpen={isAddSkillOpen}
        onClose={() => setIsAddSkillOpen(false)}
        onAddSkill={handleAddSkill}
        existingSkillIds={skills.map(s => s.id)}
      />
    </div>
  );
};

export default ScreeningConfigPage;