import React from 'react';
import { Trash2, Edit3 } from 'lucide-react';
import { Skill } from '../../types/screening';

interface SkillTableProps {
  skills: Skill[];
  onUpdateSkill: (skillId: string, updates: Partial<Skill>) => void;
  onDeleteSkill: (skillId: string) => void;
  onRebalance: () => void;
  totalWeight: number;
}

const SkillTable: React.FC<SkillTableProps> = ({ 
  skills, 
  onUpdateSkill, 
  onDeleteSkill, 
  onRebalance, 
  totalWeight 
}) => {
  const isWeightValid = Math.abs(totalWeight - 100) < 0.1;

  return (
    <div className="bg-white rounded-2xl shadow-sm border">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Suggested Skills</h2>
          <div className="flex items-center space-x-3">
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
              isWeightValid 
                ? 'bg-green-50 text-green-600' 
                : 'bg-red-50 text-red-600'
            }`}>
              Total Weight: {totalWeight.toFixed(1)}%
            </div>
            {!isWeightValid && (
              <button
                onClick={onRebalance}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Rebalance
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Skill
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Version
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Weight %
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Skill Level
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {skills.map((skill) => (
              <tr key={skill.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{skill.icon}</span>
                    <div>
                      <div className="font-medium text-gray-900">{skill.name}</div>
                      <div className="text-sm text-gray-500 capitalize">{skill.category}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-600">{skill.version}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      value={skill.weight}
                      onChange={(e) => onUpdateSkill(skill.id, { weight: parseFloat(e.target.value) || 0 })}
                      min="0"
                      max="100"
                      step="0.1"
                      className="w-20 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-500">%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="range"
                      value={skill.skillLevel}
                      onChange={(e) => onUpdateSkill(skill.id, { skillLevel: parseInt(e.target.value) })}
                      min="0"
                      max="10"
                      className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #ed0055 0%, #ed0055 ${skill.skillLevel * 10}%, #e5e7eb ${skill.skillLevel * 10}%, #e5e7eb 100%)`
                      }}
                    />
                    <span className="text-sm font-medium text-gray-900 w-6 text-center">
                      {skill.skillLevel}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onDeleteSkill(skill.id)}
                      className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                      title="Delete skill"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {skills.length === 0 && (
        <div className="p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Edit3 className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No skills added yet</h3>
          <p className="text-gray-600">Add skills to start building your assessment</p>
        </div>
      )}
    </div>
  );
};

export default SkillTable;