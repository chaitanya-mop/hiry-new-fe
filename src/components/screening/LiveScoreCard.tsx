import React from 'react';
import { Target, Award, BarChart3, TrendingUp } from 'lucide-react';
import { Skill } from '../../types/screening';
import { overallWeighted, fuzzyAdjust, band } from '../../utils/scoring';

const difficulties = [
  { id: 'EASY', label: 'Easy', color: 'text-green-600 bg-green-50' },
  { id: 'MEDIUM', label: 'Medium', color: 'text-orange-600 bg-orange-50' },
  { id: 'HARD', label: 'Hard', color: 'text-red-600 bg-red-50' }
];

interface LiveScoreCardProps {
  skills: Skill[];
  selectedQuestions: Record<string, string[]>;
  questionCounts: Record<string, Record<string, number>>;
}

const LiveScoreCard: React.FC<LiveScoreCardProps> = ({ 
  skills, 
  selectedQuestions, 
  questionCounts 
}) => {
  // Calculate mock scores for preview
  const skillScores = skills.map(skill => ({
    ...skill,
    score: Math.random() * 40 + 60, // Mock score between 60-100
    weightPct: skill.weight
  }));

  const rawScore = overallWeighted(skillScores);
  const adjustedScore = fuzzyAdjust(rawScore);
  const badge = band(adjustedScore);

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Expert':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'Intermediate':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      default:
        return 'text-orange-600 bg-orange-50 border-orange-200';
    }
  };

  const totalQuestions = Object.values(selectedQuestions).flat().length;
  const totalTime = skills.reduce((total, skill) => {
    const skillQuestions = selectedQuestions[skill.id] || [];
    return total + skillQuestions.length * 5; // Assume 5 min average per question
  }, 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6 sticky top-6">
      <div className="flex items-center space-x-2 mb-6">
        <Target className="w-6 h-6 text-primary-600" />
        <h3 className="text-xl font-semibold text-gray-900">Live Score Model</h3>
      </div>

      {/* Overall Score Preview */}
      <div className="text-center mb-6 p-4 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl border border-primary-200">
        <div className="text-3xl font-bold text-primary-600 mb-1">{adjustedScore}</div>
        <div className="text-sm text-primary-700 mb-2">Overall Weighted Score</div>
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getBadgeColor(badge)}`}>
          <Award className="w-4 h-4 mr-1" />
          {badge}
        </span>
      </div>

      {/* Assessment Overview */}
      <div className="space-y-4 mb-6">
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <span className="text-sm text-gray-600">Total Questions</span>
          <span className="font-medium text-gray-900">{totalQuestions}</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <span className="text-sm text-gray-600">Estimated Time</span>
          <span className="font-medium text-gray-900">{totalTime} min</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <span className="text-sm text-gray-600">Skills Assessed</span>
          <span className="font-medium text-gray-900">{skills.length}</span>
        </div>
      </div>

      {/* Per-Skill Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium text-gray-900 flex items-center">
          <BarChart3 className="w-4 h-4 mr-2" />
          Skill Weights
        </h4>
        
        {skills.map((skill) => {
          const skillQuestions = selectedQuestions[skill.id] || [];
          const questionCount = skillQuestions.length;
          
          return (
            <div key={skill.id} className="p-3 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{skill.icon}</span>
                  <span className="font-medium text-gray-900">{skill.name}</span>
                </div>
                <span className="text-sm font-medium text-primary-600">{skill.weight}%</span>
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Questions: {questionCount}</span>
                <span>Level: {skill.skillLevel}/10</span>
              </div>
              
              {/* Weight visualization */}
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${skill.weight}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Difficulty Mix */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h4 className="font-medium text-gray-900 mb-3 flex items-center">
          <TrendingUp className="w-4 h-4 mr-2" />
          Difficulty Distribution
        </h4>
        
        <div className="space-y-2">
          {difficulties.map((diff) => {
            const count = Object.values(selectedQuestions).flat().length; // Simplified for demo
            const percentage = count > 0 ? Math.floor(Math.random() * 40 + 20) : 0;
            
            return (
              <div key={diff.id} className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${diff.color}`}>
                  {diff.label}
                </span>
                <span className="text-sm text-gray-600">{percentage}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LiveScoreCard;