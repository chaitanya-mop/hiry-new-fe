import React, { useState } from 'react';
import PageHero from '../common/PageHero';
import { Plus, Edit3, Trash2, Award, TrendingUp, Users, Briefcase, Target, Search, Filter, Star, Calendar, CheckCircle, Clock, BarChart3, Eye, Download, Share, X, Save } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Swal from 'sweetalert2';
import CustomSelect from '../common/CustomSelect';

interface Skill {
  id: string;
  name: string;
  category: 'technical' | 'soft' | 'industry';
  rating: number; // 0-100
  yearsOfExperience: number;
  lastAssessed: string | null;
  endorsements: number;
  jobMatches: number;
  trending: boolean;
  certifications: string[];
  addedDate: string;
  lastUpdated: string;
}

interface SkillTestPageProps {
  skill: string;
  onComplete: (score: number) => void;
  onBack: () => void;
}

interface SkillCertificatePageProps {
  skill: string;
  onBack: () => void;
}

const SkillTestPage: React.FC<SkillTestPageProps> = ({ skill, onComplete, onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes
  const [isCompleted, setIsCompleted] = useState(false);

  const questions = [
    {
      id: 1,
      question: `What is a key principle of ${skill}?`,
      options: [
        'Option A - Basic understanding',
        'Option B - Advanced concept',
        'Option C - Expert level knowledge',
        'Option D - Fundamental principle'
      ],
      correctAnswer: 3
    },
    {
      id: 2,
      question: `Which best describes advanced ${skill} usage?`,
      options: [
        'Basic implementation',
        'Complex problem solving',
        'Simple applications',
        'Beginner concepts'
      ],
      correctAnswer: 1
    },
    {
      id: 3,
      question: `What is the most important aspect of ${skill}?`,
      options: [
        'Memorization',
        'Practical application',
        'Theoretical knowledge',
        'Tool familiarity'
      ],
      correctAnswer: 1
    }
  ];

  React.useEffect(() => {
    if (timeLeft > 0 && !isCompleted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      handleComplete();
    }
  }, [timeLeft, isCompleted]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    const correctAnswers = selectedAnswers.reduce((count, answer, index) => {
      return answer === questions[index]?.correctAnswer ? count + 1 : count;
    }, 0);
    
    const score = Math.round((correctAnswers / questions.length) * 100);
    setIsCompleted(true);
    
    setTimeout(() => {
      onComplete(score);
    }, 2000);
  };

  if (isCompleted) {
    const correctAnswers = selectedAnswers.reduce((count, answer, index) => {
      return answer === questions[index]?.correctAnswer ? count + 1 : count;
    }, 0);
    const score = Math.round((correctAnswers / questions.length) * 100);

    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 text-center">
            <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-8">
              <Award className="w-12 h-12 text-primary-600" />
            </div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Assessment Completed!</h1>
            <p className="text-xl text-gray-600 mb-12">You've successfully completed the {skill} assessment</p>
            
            <div className="bg-gray-50 rounded-2xl p-8 mb-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <p className="text-4xl font-bold text-primary-600 mb-2">{score}%</p>
                  <p className="text-lg text-gray-600">Overall Score</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-gray-900 mb-2">{correctAnswers}/{questions.length}</p>
                  <p className="text-lg text-gray-600">Correct Answers</p>
                </div>
                <div>
                  <span className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-semibold ${
                    score >= 80 ? 'bg-green-50 text-green-600 border border-green-200' :
                    score >= 60 ? 'bg-blue-50 text-blue-600 border border-blue-200' :
                    'bg-orange-50 text-orange-600 border border-orange-200'
                  }`}>
                    {score >= 80 ? 'Expert' : score >= 60 ? 'Advanced' : 'Intermediate'}
                  </span>
                  <p className="text-lg text-gray-600 mt-2">Skill Level</p>
                </div>
              </div>
            </div>

            <button
              onClick={onBack}
              className="px-8 py-4 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-semibold text-lg"
            >
              Update My Skills
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestionData = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-primary-600 transition-colors text-lg font-medium"
          >
            ← Back to Skills
          </button>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center text-gray-600">
              <Clock className="w-6 h-6 mr-3" />
              <span className="font-mono text-2xl font-bold">{formatTime(timeLeft)}</span>
            </div>
            <div className="text-lg text-gray-600">
              Question {currentQuestion + 1} of {questions.length}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
          <div
            className="bg-primary-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* Test Content */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{skill} Assessment</h1>
            <p className="text-xl text-gray-600">Choose the best answer for each question</p>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-8">
              {currentQuestionData.question}
            </h2>

            <div className="space-y-4">
              {currentQuestionData.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full text-left p-6 border-2 rounded-xl transition-all duration-200 ${
                    selectedAnswers[currentQuestion] === index
                      ? 'border-primary-600 bg-primary-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${
                      selectedAnswers[currentQuestion] === index
                        ? 'border-primary-600 bg-primary-600'
                        : 'border-gray-300'
                    }`}>
                      {selectedAnswers[currentQuestion] === index && (
                        <div className="w-3 h-3 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="text-lg text-gray-900">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              Previous
            </button>

            <div className="flex space-x-4">
              <button
                onClick={handleComplete}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                Submit Test
              </button>
              <button
                onClick={handleNext}
                disabled={selectedAnswers[currentQuestion] === undefined}
                className="px-8 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {currentQuestion === questions.length - 1 ? 'Complete' : 'Next'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SkillCertificatePage: React.FC<SkillCertificatePageProps> = ({ skill, onBack }) => {
  const certificate = {
    skill: skill,
    score: 92,
    level: 'Expert',
    completedDate: '2024-01-20',
    certificateId: 'HIRY-' + skill.toUpperCase().replace(/\s+/g, '') + '-2024-001',
    validUntil: '2025-01-20'
  };

  const handleDownload = () => {
    Swal.fire({
      title: '📄 Certificate Downloaded!',
      text: 'Your certificate has been downloaded successfully.',
      icon: 'success',
      confirmButtonText: 'Awesome!',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-primary-600 transition-colors text-lg font-medium mb-8"
        >
          ← Back to Skills
        </button>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-12 text-white text-center">
            <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Certificate of Achievement</h1>
            <p className="text-xl text-primary-100">Hiry AI Skills Assessment Platform</p>
          </div>

          <div className="p-12">
            <div className="text-center mb-12">
              <p className="text-2xl text-gray-600 mb-6">This is to certify that</p>
              <h2 className="text-5xl font-bold text-gray-900 mb-6">Sarah Johnson</h2>
              <p className="text-2xl text-gray-600 mb-4">has successfully completed the</p>
              <h3 className="text-3xl font-semibold text-primary-600 mb-8">{certificate.skill} Assessment</h3>
              
              <div className="flex items-center justify-center space-x-12 mb-12">
                <div className="text-center">
                  <div className="text-5xl font-bold text-primary-600 mb-2">{certificate.score}%</div>
                  <div className="text-lg text-gray-600">Score</div>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-gray-900 mb-2">{certificate.level}</div>
                  <div className="text-lg text-gray-600">Level</div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-6">Assessment Details</h4>
                  <div className="space-y-4 text-lg">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Certificate ID:</span>
                      <span className="text-gray-900 font-mono">{certificate.certificateId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Completed Date:</span>
                      <span className="text-gray-900">{new Date(certificate.completedDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Valid Until:</span>
                      <span className="text-gray-900">{new Date(certificate.validUntil).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-6">Skills Validated</h4>
                  <div className="space-y-3">
                    {[
                      'Advanced problem-solving abilities',
                      'Technical proficiency in ' + certificate.skill,
                      'Industry best practices knowledge',
                      'Practical application skills'
                    ].map((skillItem, index) => (
                      <div key={index} className="flex items-center text-lg">
                        <CheckCircle className="w-6 h-6 text-emerald-600 mr-3" />
                        <span className="text-gray-700">{skillItem}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 px-12 py-8 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="text-lg text-gray-600">
                <p>Certificate #{certificate.certificateId}</p>
                <p>Digitally signed and verified</p>
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={() => navigator.clipboard.writeText(window.location.href)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium flex items-center"
                >
                  <Share className="w-5 h-5 mr-2" />
                  Share
                </button>
                <button
                  onClick={handleDownload}
                  className="px-8 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium flex items-center"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SkillsPage: React.FC = () => {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState<'skills' | 'test' | 'certificate'>('skills');
  const [selectedSkillForTest, setSelectedSkillForTest] = useState<string>('');
  const [selectedSkillForCertificate, setSelectedSkillForCertificate] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'technical' | 'soft' | 'industry'>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'name' | 'experience' | 'updated'>('rating');
  const [showAddSkillModal, setShowAddSkillModal] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);

  const categoryFilterOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'technical', label: 'Technical' },
    { value: 'soft', label: 'Soft Skills' },
    { value: 'industry', label: 'Industry' }
  ];

  const sortByOptions = [
    { value: 'rating', label: 'Sort by Rating' },
    { value: 'name', label: 'Sort by Name' },
    { value: 'experience', label: 'Sort by Experience' },
    { value: 'updated', label: 'Sort by Updated' }
  ];

  const skillCategoryOptions = [
    { value: 'technical', label: 'Technical' },
    { value: 'soft', label: 'Soft Skills' },
    { value: 'industry', label: 'Industry Knowledge' }
  ];

  // Only job seekers can manage skills
  if (user?.userType !== 'job-seeker') {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Skills Management</h2>
            <p className="text-xl text-gray-600">This feature is available for job seekers to manage their professional skills.</p>
          </div>
        </div>
      </div>
    );
  }

  const [skills, setSkills] = useState<Skill[]>([
    {
      id: '1',
      name: 'React.js',
      category: 'technical',
      rating: 92,
      yearsOfExperience: 5,
      lastAssessed: '2024-01-15',
      endorsements: 23,
      jobMatches: 156,
      trending: true,
      certifications: ['React Professional Certificate'],
      addedDate: '2023-06-15',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'JavaScript',
      category: 'technical',
      rating: 88,
      yearsOfExperience: 6,
      lastAssessed: '2024-01-10',
      endorsements: 34,
      jobMatches: 234,
      trending: true,
      certifications: ['JavaScript Expert Certificate'],
      addedDate: '2023-05-20',
      lastUpdated: '2024-01-10'
    },
    {
      id: '3',
      name: 'Leadership',
      category: 'soft',
      rating: 78,
      yearsOfExperience: 4,
      lastAssessed: null,
      endorsements: 18,
      jobMatches: 89,
      trending: false,
      certifications: [],
      addedDate: '2023-08-10',
      lastUpdated: '2023-12-05'
    },
    {
      id: '4',
      name: 'Product Design',
      category: 'technical',
      rating: 85,
      yearsOfExperience: 8,
      lastAssessed: '2023-12-20',
      endorsements: 45,
      jobMatches: 67,
      trending: false,
      certifications: ['UX Design Certificate'],
      addedDate: '2023-04-12',
      lastUpdated: '2023-12-20'
    },
    {
      id: '5',
      name: 'Project Management',
      category: 'soft',
      rating: 72,
      yearsOfExperience: 3,
      lastAssessed: null,
      endorsements: 12,
      jobMatches: 45,
      trending: false,
      certifications: [],
      addedDate: '2023-09-15',
      lastUpdated: '2023-11-20'
    },
    {
      id: '6',
      name: 'Agile Methodology',
      category: 'industry',
      rating: 80,
      yearsOfExperience: 4,
      lastAssessed: '2024-01-05',
      endorsements: 15,
      jobMatches: 78,
      trending: true,
      certifications: ['Scrum Master Certificate'],
      addedDate: '2023-07-08',
      lastUpdated: '2024-01-05'
    }
  ]);

  const [newSkill, setNewSkill] = useState({
    name: '',
    category: 'technical' as const,
    rating: 50,
    yearsOfExperience: 1
  });

  const handleAddSkill = () => {
    if (!newSkill.name.trim()) {
      Swal.fire({
        title: 'Missing Information',
        text: 'Please enter a skill name.',
        icon: 'warning',
        confirmButtonColor: '#ed0055'
      });
      return;
    }

    const skill: Skill = {
      id: Date.now().toString(),
      name: newSkill.name,
      category: newSkill.category,
      rating: newSkill.rating,
      yearsOfExperience: newSkill.yearsOfExperience,
      lastAssessed: null,
      endorsements: 0,
      jobMatches: Math.floor(Math.random() * 100) + 20,
      trending: Math.random() > 0.7,
      certifications: [],
      addedDate: new Date().toISOString(),
      lastUpdated: new Date().toISOString()
    };

    setSkills(prev => [...prev, skill]);
    setNewSkill({ name: '', category: 'technical', rating: 50, yearsOfExperience: 1 });
    setShowAddSkillModal(false);

    Swal.fire({
      title: '✅ Skill Added!',
      text: `${skill.name} has been added to your skills portfolio.`,
      icon: 'success',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true
    });
  };

  const handleEditSkill = (skill: Skill) => {
    setEditingSkill(skill);
  };

  const handleUpdateSkill = () => {
    if (!editingSkill) return;

    setSkills(prev => prev.map(skill => 
      skill.id === editingSkill.id 
        ? { ...editingSkill, lastUpdated: new Date().toISOString() }
        : skill
    ));
    setEditingSkill(null);

    Swal.fire({
      title: '✅ Skill Updated!',
      text: `${editingSkill.name} has been updated successfully.`,
      icon: 'success',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true
    });
  };

  const handleDeleteSkill = (skillId: string, skillName: string) => {
    Swal.fire({
      title: 'Delete Skill?',
      text: `Are you sure you want to remove "${skillName}" from your skills?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280'
    }).then((result) => {
      if (result.isConfirmed) {
        setSkills(prev => prev.filter(skill => skill.id !== skillId));
        Swal.fire({
          title: 'Deleted!',
          text: `${skillName} has been removed from your skills.`,
          icon: 'success',
          confirmButtonColor: '#ed0055',
          timer: 3000,
          timerProgressBar: true
        });
      }
    });
  };

  const handleTakeAssessment = (skillName: string) => {
    setSelectedSkillForTest(skillName);
    setCurrentView('test');
  };

  const handleAssessmentComplete = (score: number) => {
    if (selectedSkillForTest) {
      setSkills(prev => prev.map(skill => 
        skill.name === selectedSkillForTest 
          ? { 
              ...skill, 
              rating: score, 
              lastAssessed: new Date().toISOString(),
              lastUpdated: new Date().toISOString()
            }
          : skill
      ));
      
      setSelectedSkillForCertificate(selectedSkillForTest);
      setCurrentView('certificate');
    }
  };

  const handleViewCertificate = (skillName: string) => {
    setSelectedSkillForCertificate(skillName);
    setCurrentView('certificate');
  };

  const handleBackToSkills = () => {
    setCurrentView('skills');
    setSelectedSkillForTest('');
    setSelectedSkillForCertificate('');
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 90) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (rating >= 80) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (rating >= 70) return 'text-orange-600 bg-orange-50 border-orange-200';
    if (rating >= 60) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getRatingLevel = (rating: number) => {
    if (rating >= 90) return 'Expert';
    if (rating >= 80) return 'Advanced';
    if (rating >= 70) return 'Intermediate';
    if (rating >= 60) return 'Developing';
    return 'Beginner';
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'technical':
        return '💻';
      case 'soft':
        return '🤝';
      case 'industry':
        return '🏢';
      default:
        return '📋';
    }
  };

  const filteredSkills = skills.filter(skill => {
    const matchesSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || skill.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const sortedSkills = [...filteredSkills].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'name':
        return a.name.localeCompare(b.name);
      case 'experience':
        return b.yearsOfExperience - a.yearsOfExperience;
      case 'updated':
        return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
      default:
        return 0;
    }
  });

  // Render different views
  if (currentView === 'test') {
    return (
      <SkillTestPage
        skill={selectedSkillForTest}
        onComplete={handleAssessmentComplete}
        onBack={handleBackToSkills}
      />
    );
  }

  if (currentView === 'certificate') {
    return (
      <SkillCertificatePage
        skill={selectedSkillForCertificate}
        onBack={handleBackToSkills}
      />
    );
  }

  const averageRating = skills.length > 0 ? Math.round(skills.reduce((sum, skill) => sum + skill.rating, 0) / skills.length) : 0;
  const verifiedSkills = skills.filter(skill => skill.lastAssessed).length;
  const totalEndorsements = skills.reduce((sum, skill) => sum + skill.endorsements, 0);
  const totalJobMatches = skills.reduce((sum, skill) => sum + skill.jobMatches, 0);

  return (
    <div>
      <PageHero
        title="Skills Portfolio"
        subtitle="Manage skills and certifications"
        kpis={[
          { label: 'Skills', value: skills.length, color: 'blue' },
          { label: 'Verified', value: verifiedSkills, color: 'green' },
          { label: 'Score', value: `${averageRating}%`, color: 'orange' },
          { label: 'Matches', value: totalJobMatches > 999 ? `${(totalJobMatches/1000).toFixed(1)}k` : totalJobMatches.toString(), color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="add" onClick={() => setShowAddSkillModal(true)} className="btn-primary">Add</button>
        ]}
      />

      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">Total Skills</p>
                  <p className="text-3xl font-bold text-gray-900">{skills.length}</p>
                  <p className="text-sm text-emerald-600 font-medium">+2 this month</p>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">Verified Skills</p>
                  <p className="text-3xl font-bold text-gray-900">{verifiedSkills}</p>
                  <p className="text-sm text-emerald-600 font-medium">+1 this week</p>
                </div>
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">Avg Rating</p>
                  <p className="text-3xl font-bold text-gray-900">{averageRating}%</p>
                  <p className="text-sm text-emerald-600 font-medium">+5% improvement</p>
                </div>
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">Job Matches</p>
                  <p className="text-3xl font-bold text-gray-900">{totalJobMatches}</p>
                  <p className="text-sm text-emerald-600 font-medium">+23 new</p>
                </div>
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Skills Management */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">My Skills Portfolio</h2>
                  <p className="text-gray-600 mt-1">Manage and showcase your professional skills</p>
                </div>
                <button
                  onClick={() => setShowAddSkillModal(true)}
                  className="px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium flex items-center"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Add Skill
                </button>
              </div>

              {/* Search and Filters */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search skills..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              
                <CustomSelect
                  options={categoryFilterOptions}
                  value={categoryFilter}
                  onChange={(value) => setCategoryFilter(value as any)}
                  placeholder="All Categories"
                />

                <CustomSelect
                  options={sortByOptions}
                  value={sortBy}
                  onChange={(value) => setSortBy(value as any)}
                  placeholder="Sort by Rating"
                />
              </div>
            </div>

            <div className="p-6">
              {sortedSkills.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {sortedSkills.map((skill) => (
                    <div key={skill.id} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-gray-300 transition-all duration-200">
                      {/* Card Header */}
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center space-x-4">
                          <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center">
                            <span className="text-2xl">{getCategoryIcon(skill.category)}</span>
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">{skill.name}</h3>
                            <p className="text-sm text-gray-600 capitalize font-medium">{skill.category} skill</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {skill.trending && (
                            <span className="inline-flex items-center px-2 py-1 bg-red-50 text-red-600 rounded-full text-xs font-medium border border-red-200">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              Trending
                            </span>
                          )}
                          <button
                            onClick={() => handleEditSkill(skill)}
                            className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteSkill(skill.id, skill.name)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Rating Display */}
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-semibold text-gray-700">Skill Rating</span>
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border ${getRatingColor(skill.rating)}`}>
                            {skill.rating}% • {getRatingLevel(skill.rating)}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-primary-600 h-3 rounded-full transition-all duration-500"
                            style={{ width: `${skill.rating}%` }}
                          />
                        </div>
                      </div>

                      {/* Skill Metrics */}
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="text-center p-4 bg-gray-50 rounded-xl">
                          <div className="text-2xl font-bold text-gray-900 mb-1">{skill.yearsOfExperience}</div>
                          <div className="text-sm text-gray-600">Years Experience</div>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-xl">
                          <div className="text-2xl font-bold text-gray-900 mb-1">{skill.endorsements}</div>
                          <div className="text-sm text-gray-600">Endorsements</div>
                        </div>
                        <div className="text-center p-4 bg-blue-50 rounded-xl">
                          <div className="text-2xl font-bold text-blue-600 mb-1">{skill.jobMatches}</div>
                          <div className="text-sm text-blue-700">Job Matches</div>
                        </div>
                        <div className="text-center p-4 bg-emerald-50 rounded-xl">
                          <div className="text-lg font-bold text-emerald-600 mb-1">
                            {skill.lastAssessed ? '✓' : '—'}
                          </div>
                          <div className="text-sm text-emerald-700">Verified</div>
                        </div>
                      </div>

                      {/* Certifications */}
                      {skill.certifications.length > 0 && (
                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-gray-700 mb-3">Certifications</h4>
                          <div className="flex flex-wrap gap-2">
                            {skill.certifications.map((cert, index) => (
                              <span key={index} className="inline-flex items-center px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-medium border border-green-200">
                                <Award className="w-3 h-3 mr-1" />
                                {cert}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="space-y-3">
                        {skill.lastAssessed ? (
                          <div className="grid grid-cols-2 gap-3">
                            <button
                              onClick={() => handleViewCertificate(skill.name)}
                              className="px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium flex items-center justify-center"
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              Certificate
                            </button>
                            <button
                              onClick={() => handleTakeAssessment(skill.name)}
                              className="px-4 py-3 border border-primary-600 text-primary-600 rounded-xl hover:bg-primary-50 transition-colors font-medium flex items-center justify-center"
                            >
                              <Target className="w-4 h-4 mr-2" />
                              Retake
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleTakeAssessment(skill.name)}
                            className="w-full px-4 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium flex items-center justify-center"
                          >
                            <Target className="w-4 h-4 mr-2" />
                            Take Assessment
                          </button>
                        )}
                      </div>

                      {/* Last Updated */}
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <p className="text-xs text-gray-500">
                          Last updated: {new Date(skill.lastUpdated).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Award className="w-10 h-10 text-gray-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">No skills found</h3>
                  <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
                    {searchTerm || categoryFilter !== 'all' 
                      ? 'Try adjusting your search or filters.' 
                      : 'Start building your skills portfolio by adding your first skill.'}
                  </p>
                  <button
                    onClick={() => setShowAddSkillModal(true)}
                    className="px-8 py-4 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium"
                  >
                    Add Your First Skill
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add Skill Modal */}
      {showAddSkillModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Add New Skill</h2>
                <button
                  onClick={() => setShowAddSkillModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Skill Name</label>
                  <input
                    type="text"
                    value={newSkill.name}
                    onChange={(e) => setNewSkill(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="e.g., React.js, Leadership, Project Management"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                  <CustomSelect
                    options={skillCategoryOptions}
                    value={newSkill.category}
                    onChange={(value) => setNewSkill(prev => ({ ...prev, category: value as any }))}
                    placeholder="Select category"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Current Rating: {newSkill.rating}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={newSkill.rating}
                    onChange={(e) => setNewSkill(prev => ({ ...prev, rating: parseInt(e.target.value) }))}
                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #ed0055 0%, #ed0055 ${newSkill.rating}%, #e5e7eb ${newSkill.rating}%, #e5e7eb 100%)`
                    }}
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>Beginner</span>
                    <span>Expert</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Years of Experience</label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={newSkill.yearsOfExperience}
                    onChange={(e) => setNewSkill(prev => ({ ...prev, yearsOfExperience: parseInt(e.target.value) || 0 }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowAddSkillModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddSkill}
                  className="flex-1 px-4 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium"
                >
                  Add Skill
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Skill Modal */}
      {editingSkill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Edit Skill</h2>
                <button
                  onClick={() => setEditingSkill(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Skill Name</label>
                  <input
                    type="text"
                    value={editingSkill.name}
                    onChange={(e) => setEditingSkill(prev => prev ? ({ ...prev, name: e.target.value }) : null)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                  <CustomSelect
                    options={skillCategoryOptions}
                    value={editingSkill.category}
                    onChange={(value) => setEditingSkill(prev => prev ? ({ ...prev, category: value as any }) : null)}
                    placeholder="Select category"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Current Rating: {editingSkill.rating}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={editingSkill.rating}
                    onChange={(e) => setEditingSkill(prev => prev ? ({ ...prev, rating: parseInt(e.target.value) }) : null)}
                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #ed0055 0%, #ed0055 ${editingSkill.rating}%, #e5e7eb ${editingSkill.rating}%, #e5e7eb 100%)`
                    }}
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>Beginner</span>
                    <span>Expert</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Years of Experience</label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={editingSkill.yearsOfExperience}
                    onChange={(e) => setEditingSkill(prev => prev ? ({ ...prev, yearsOfExperience: parseInt(e.target.value) || 0 }) : null)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
              <div className="flex space-x-3">
                <button
                  onClick={() => setEditingSkill(null)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdateSkill}
                  className="flex-1 px-4 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium flex items-center justify-center"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Update Skill
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillsPage;