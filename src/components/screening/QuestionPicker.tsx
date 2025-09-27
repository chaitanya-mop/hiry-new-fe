import React, { useState, useEffect } from 'react';
import { Search, Filter, Clock, Target, Plus, Minus } from 'lucide-react';
import { getQuestions } from '../../lib/api';
import { Question, Skill, Difficulty, QuestionType } from '../../types/screening';
import CustomSelect from '../common/CustomSelect';

interface QuestionPickerProps {
  skills: Skill[];
  selectedQuestions: Record<string, string[]>;
  onUpdateQuestions: (skillId: string, questionIds: string[]) => void;
}

const QuestionPicker: React.FC<QuestionPickerProps> = ({ 
  skills, 
  selectedQuestions, 
  onUpdateQuestions 
}) => {
  const [activeTab, setActiveTab] = useState<QuestionType>('MCQ');
  const [selectedSkill, setSelectedSkill] = useState<string>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | ''>('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const questionTypes: { id: QuestionType; label: string }[] = [
    { id: 'MCQ', label: 'MCQ' },
    { id: 'CODING', label: 'CODING' },
    { id: 'CASE', label: 'CASE' }
  ];

  const difficulties: { id: Difficulty; label: string; color: string }[] = [
    { id: 'EASY', label: 'Easy', color: 'text-green-600 bg-green-50' },
    { id: 'MEDIUM', label: 'Medium', color: 'text-orange-600 bg-orange-50' },
    { id: 'HARD', label: 'Hard', color: 'text-red-600 bg-red-50' }
  ];

  const skillOptions = [
    { value: '', label: 'Choose a skill' },
    ...skills.map(skill => ({ value: skill.id, label: `${skill.icon} ${skill.name}` }))
  ];

  const difficultyOptions = [
    { value: '', label: 'All Levels' },
    ...difficulties.map(diff => ({ value: diff.id, label: diff.label }))
  ];

  useEffect(() => {
    if (selectedSkill) {
      loadQuestions();
    }
  }, [selectedSkill, activeTab, selectedDifficulty]);

  const loadQuestions = async () => {
    if (!selectedSkill) return;
    
    setIsLoading(true);
    try {
      const data = await getQuestions(selectedSkill, activeTab, selectedDifficulty);
      setQuestions(data);
    } catch (error) {
      console.error('Failed to load questions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const isQuestionSelected = (questionId: string) => {
    return Object.values(selectedQuestions).flat().includes(questionId);
  };

  const handleQuestionToggle = (question: Question) => {
    const skillQuestions = selectedQuestions[question.skillId] || [];
    const isSelected = skillQuestions.includes(question.id);
    
    const updatedQuestions = isSelected
      ? skillQuestions.filter(id => id !== question.id)
      : [...skillQuestions, question.id];
    
    onUpdateQuestions(question.skillId, updatedQuestions);
  };

  const getQuestionCounts = () => {
    const counts: Record<string, Record<QuestionType, number>> = {};
    
    skills.forEach(skill => {
      counts[skill.id] = { MCQ: 0, CODING: 0, CASE: 0 };
      const skillQuestions = selectedQuestions[skill.id] || [];
      
      skillQuestions.forEach(questionId => {
        const question = questions.find(q => q.id === questionId);
        if (question) {
          counts[skill.id][question.type]++;
        }
      });
    });
    
    return counts;
  };

  const getDifficultyColor = (difficulty: Difficulty) => {
    const difficultyConfig = difficulties.find(d => d.id === difficulty);
    return difficultyConfig?.color || 'text-gray-600 bg-gray-50';
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Question Bank</h2>
        
        {/* Filters */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Skill
            </label>
            <CustomSelect
              options={skillOptions}
              value={selectedSkill}
              onChange={setSelectedSkill}
              placeholder="Choose a skill"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Difficulty
            </label>
            <CustomSelect
              options={difficultyOptions}
              value={selectedDifficulty}
              onChange={(value) => setSelectedDifficulty(value as Difficulty | '')}
              placeholder="All Levels"
              size="sm"
            />
          </div>
        </div>

        {/* Question Type Tabs */}
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {questionTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveTab(type.id)}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === type.id
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Questions List */}
      <div className="p-6">
        {!selectedSkill ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Select a skill</h3>
            <p className="text-gray-600">Choose a skill from the dropdown to view available questions</p>
          </div>
        ) : isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse p-4 border border-gray-200 rounded-lg">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {questions.map((question) => {
              const isSelected = isQuestionSelected(question.id);
              return (
                <div
                  key={question.id}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                    isSelected
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => handleQuestionToggle(question)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-medium text-gray-900">{question.title}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(question.difficulty)}`}>
                          {question.difficulty}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{question.content}</p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {question.expectedTimeMin} min
                        </span>
                        <span className="flex items-center">
                          <Target className="w-3 h-3 mr-1" />
                          {question.type}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuestionToggle(question);
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        isSelected
                          ? 'text-red-600 hover:bg-red-50'
                          : 'text-primary-600 hover:bg-primary-50'
                      }`}
                    >
                      {isSelected ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              );
            })}
            
            {questions.length === 0 && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No questions found</h3>
                <p className="text-gray-600">Try adjusting your filters or selecting a different skill</p>
              </div>
            )}
          </div>
        )}

        {/* Question Counts Summary */}
        {selectedSkill && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Questions Selected</h4>
            <div className="grid grid-cols-3 gap-2 text-sm">
              {questionTypes.map((type) => {
                const count = (selectedQuestions[selectedSkill] || []).filter(qId => {
                  const q = questions.find(question => question.id === qId);
                  return q?.type === type.id;
                }).length;
                
                return (
                  <div key={type.id} className="text-center p-2 bg-white rounded">
                    <div className="font-medium text-gray-900">{count}</div>
                    <div className="text-xs text-gray-500">{type.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionPicker;
