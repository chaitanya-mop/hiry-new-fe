import React, { useState } from 'react';
import PageHero from '../common/PageHero';
import { BookOpen, Code, Award, Play, CheckCircle, Clock, Star, Target, TrendingUp, Users, Zap, ArrowRight, Calendar, BarChart3, Eye } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import CodingChallengePage from './CodingChallengePage';
import Swal from 'sweetalert2';

const LearnPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'paths' | 'practice' | 'assessments'>('paths');
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [selectedChallenge, setSelectedChallenge] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<'main' | 'challenge'>('main');

  // Only job seekers can access learning features
  if (user?.userType !== 'job-seeker') {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Learning Platform</h2>
            <p className="text-xl text-gray-600">This feature is available for job seekers to enhance their skills.</p>
          </div>
        </div>
      </div>
    );
  }

  const learningPaths = [
    {
      id: 'react-mastery',
      title: 'React Mastery',
      description: 'Master React.js from fundamentals to advanced patterns',
      level: 'Intermediate',
      duration: '8 weeks',
      modules: 12,
      enrolled: 1250,
      rating: 4.8,
      progress: 35,
      instructor: 'Sarah Chen',
      skills: ['React', 'JSX', 'Hooks', 'State Management'],
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
      nextLesson: 'Advanced Hooks Patterns',
      estimatedCompletion: '6 weeks remaining'
    },
    {
      id: 'fullstack-js',
      title: 'Full Stack JavaScript',
      description: 'Build complete web applications with modern JavaScript stack',
      level: 'Advanced',
      duration: '12 weeks',
      modules: 18,
      enrolled: 890,
      rating: 4.9,
      progress: 0,
      instructor: 'Michael Rodriguez',
      skills: ['Node.js', 'Express', 'MongoDB', 'React'],
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
      nextLesson: 'Setting up Development Environment',
      estimatedCompletion: '12 weeks'
    },
    {
      id: 'python-data',
      title: 'Python for Data Science',
      description: 'Learn data analysis and machine learning with Python',
      level: 'Beginner',
      duration: '10 weeks',
      modules: 15,
      enrolled: 2100,
      rating: 4.7,
      progress: 60,
      instructor: 'Dr. Emily Watson',
      skills: ['Python', 'Pandas', 'NumPy', 'Machine Learning'],
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
      nextLesson: 'Advanced Data Visualization',
      estimatedCompletion: '4 weeks remaining'
    },
    {
      id: 'aws-cloud',
      title: 'AWS Cloud Architecture',
      description: 'Design and deploy scalable cloud solutions on AWS',
      level: 'Advanced',
      duration: '6 weeks',
      modules: 10,
      enrolled: 650,
      rating: 4.6,
      progress: 0,
      instructor: 'James Kim',
      skills: ['AWS', 'Cloud Architecture', 'DevOps', 'Security'],
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
      nextLesson: 'Introduction to AWS Services',
      estimatedCompletion: '6 weeks'
    }
  ];

  const codingChallenges = [
    {
      id: 'array-manipulation',
      title: 'Array Manipulation',
      difficulty: 'Medium',
      language: 'JavaScript',
      description: 'Practice array methods and algorithms',
      completed: true,
      timeSpent: '45 min',
      score: 92,
      attempts: 3
    },
    {
      id: 'async-programming',
      title: 'Async Programming',
      difficulty: 'Hard',
      language: 'JavaScript',
      description: 'Master promises, async/await, and error handling',
      completed: false,
      timeSpent: null,
      score: null,
      attempts: 0
    },
    {
      id: 'data-structures',
      title: 'Data Structures',
      difficulty: 'Hard',
      language: 'Python',
      description: 'Implement common data structures from scratch',
      completed: true,
      timeSpent: '120 min',
      score: 88,
      attempts: 2
    }
  ];

  const skillAssessments = [
    {
      id: 'react-assessment',
      skill: 'React.js',
      status: 'completed',
      score: 92,
      badge: 'Expert',
      completedDate: '2024-01-15',
      questions: 25,
      timeSpent: '45 min'
    },
    {
      id: 'js-assessment',
      skill: 'JavaScript',
      status: 'available',
      score: null,
      badge: null,
      completedDate: null,
      questions: 30,
      timeSpent: null
    },
    {
      id: 'python-assessment',
      skill: 'Python',
      status: 'in-progress',
      score: null,
      badge: null,
      completedDate: null,
      questions: 28,
      timeSpent: '15 min'
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'Intermediate':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'Advanced':
        return 'text-purple-600 bg-purple-50 border-purple-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'text-green-600 bg-green-50';
      case 'Medium':
        return 'text-orange-600 bg-orange-50';
      case 'Hard':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50';
      case 'in-progress':
        return 'text-blue-600 bg-blue-50';
      case 'available':
        return 'text-gray-600 bg-gray-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const handleStartPath = (pathId: string) => {
    setSelectedPath(pathId);
    console.log('Starting learning path:', pathId);
  };

  const handleStartChallenge = (challengeId: string) => {
    setSelectedChallenge(challengeId);
    setCurrentView('challenge');
  };

  const handleChallengeComplete = (score: number) => {
    setCurrentView('main');
    setSelectedChallenge(null);
    
    Swal.fire({
      title: '🎉 Challenge Completed!',
      html: `
        <div class="text-center">
          <div class="text-4xl font-bold text-primary-600 mb-2">${score}%</div>
          <p>Great job! You've earned points for completing this challenge.</p>
        </div>
      `,
      icon: 'success',
      confirmButtonColor: '#ed0055',
      timer: 4000,
      timerProgressBar: true
    });
  };

  const handleBackFromChallenge = () => {
    setCurrentView('main');
    setSelectedChallenge(null);
  };

  const handleStartAssessment = (assessmentId: string) => {
    console.log('Starting assessment:', assessmentId);
  };

  const handleViewCertificate = (skill: string) => {
    console.log('Viewing certificate for:', skill);
  };

  // Show coding challenge interface
  if (currentView === 'challenge' && selectedChallenge) {
    return (
      <CodingChallengePage
        challengeId={selectedChallenge}
        onBack={handleBackFromChallenge}
        onComplete={handleChallengeComplete}
      />
    );
  }

  return (
    <div>
      <PageHero
        title="Learn & Practice"
        subtitle="Learning paths and coding practice"
        kpis={[
          { label: 'Completed', value: '4', color: 'green' },
          { label: 'Active', value: '12', color: 'blue' },
          { label: 'Assessments', value: skillAssessments.filter(a => a.status === 'completed').length, color: 'orange' },
          { label: 'Score', value: `${Math.round(skillAssessments.filter(a => a.score).reduce((sum, a) => sum + (a.score || 0), 0) / skillAssessments.filter(a => a.score).length) || 0}%`, color: 'purple', hideBelow: 'sm' }
        ]}
        actions={[
          <button key="continue" className="btn-primary">Continue</button>
        ]}
      />

      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-6">
          {/* Tab Navigation */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-8">
            <div className="border-b border-gray-200">
              <nav className="flex">
                <button
                  onClick={() => setActiveTab('paths')}
                  className={`px-8 py-4 font-semibold text-lg border-b-2 transition-colors ${
                    activeTab === 'paths'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <BookOpen className="w-5 h-5 mr-2 inline" />
                  Learning Paths
                </button>
                <button
                  onClick={() => setActiveTab('practice')}
                  className={`px-8 py-4 font-semibold text-lg border-b-2 transition-colors ${
                    activeTab === 'practice'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Code className="w-5 h-5 mr-2 inline" />
                  Code Practice
                </button>
                <button
                  onClick={() => setActiveTab('assessments')}
                  className={`px-8 py-4 font-semibold text-lg border-b-2 transition-colors ${
                    activeTab === 'assessments'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Award className="w-5 h-5 mr-2 inline" />
                  Skill Assessments
                </button>
              </nav>
            </div>

            <div className="p-8">
              {/* Learning Paths Tab */}
              {activeTab === 'paths' && (
                <div className="space-y-8">
                  <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Structured Learning Paths</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">Follow curated learning journeys designed by industry experts to advance your career</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {learningPaths.map((path) => (
                      <div key={path.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-gray-300 transition-all duration-300">
                        {/* Course Image */}
                        <div className="relative">
                          <img
                            src={path.image}
                            alt={path.title}
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute top-4 right-4">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border ${getLevelColor(path.level)}`}>
                              {path.level}
                            </span>
                          </div>
                          <div className="absolute bottom-4 left-4">
                            <div className="flex items-center space-x-2">
                              <Star className="w-4 h-4 fill-current text-yellow-400" />
                              <span className="text-white font-semibold">{path.rating}</span>
                            </div>
                          </div>
                        </div>

                        <div className="p-8">
                          {/* Course Header */}
                          <div className="mb-6">
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{path.title}</h3>
                            <p className="text-gray-600 text-lg leading-relaxed mb-4">{path.description}</p>
                            
                            <div className="flex items-center space-x-6 text-sm text-gray-500 mb-4">
                              <span className="flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                {path.duration}
                              </span>
                              <span className="flex items-center">
                                <BookOpen className="w-4 h-4 mr-1" />
                                {path.modules} modules
                              </span>
                              <span className="flex items-center">
                                <Users className="w-4 h-4 mr-1" />
                                {path.enrolled.toLocaleString()} enrolled
                              </span>
                            </div>

                            {/* Skills Tags */}
                            <div className="flex flex-wrap gap-2 mb-6">
                              {path.skills.map((skill, index) => (
                                <span key={index} className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium border border-blue-200">
                                  {skill}
                                </span>
                              ))}
                            </div>

                            {/* Progress Section */}
                            {path.progress > 0 && (
                              <div className="bg-primary-50 rounded-xl p-4 mb-6 border border-primary-200">
                                <div className="flex items-center justify-between text-sm mb-3">
                                  <span className="text-primary-700 font-semibold">Your Progress</span>
                                  <span className="font-bold text-primary-600">{path.progress}%</span>
                                </div>
                                <div className="w-full bg-primary-200 rounded-full h-2 mb-3">
                                  <div
                                    className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                                    style={{ width: `${path.progress}%` }}
                                  />
                                </div>
                                <div className="text-sm text-primary-700">
                                  <p className="font-medium">Next: {path.nextLesson}</p>
                                  <p>{path.estimatedCompletion}</p>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Action Buttons */}
                          <div className="flex space-x-4">
                            {path.progress > 0 ? (
                              <button
                                onClick={() => handleStartPath(path.id)}
                                className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-semibold flex items-center justify-center"
                              >
                                <Play className="w-5 h-5 mr-2" />
                                Continue Learning
                              </button>
                            ) : (
                              <button
                                onClick={() => handleStartPath(path.id)}
                                className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-semibold flex items-center justify-center"
                              >
                                <BookOpen className="w-5 h-5 mr-2" />
                                Start Path
                              </button>
                            )}
                            <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold">
                              Preview
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Recommended Paths */}
                  <div className="mt-12">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Recommended for You</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[
                        { title: 'TypeScript Fundamentals', level: 'Intermediate', duration: '4 weeks' },
                        { title: 'System Design', level: 'Advanced', duration: '8 weeks' },
                        { title: 'UI/UX Design Principles', level: 'Beginner', duration: '6 weeks' }
                      ].map((path, index) => (
                        <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-gray-300 transition-all duration-200">
                          <div className="flex items-center space-x-4 mb-4">
                            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                              <BookOpen className="w-6 h-6 text-gray-600" />
                            </div>
                            <div>
                              <h4 className="text-lg font-bold text-gray-900">{path.title}</h4>
                              <div className="flex items-center space-x-3 text-sm text-gray-600 mt-1">
                                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold border ${getLevelColor(path.level)}`}>
                                  {path.level}
                                </span>
                                <span>{path.duration}</span>
                              </div>
                            </div>
                          </div>
                          <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold">
                            Learn More
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Code Practice Tab */}
              {activeTab === 'practice' && (
                <div className="space-y-8">
                  <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Coding Challenges</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">Sharpen your programming skills with hands-on challenges</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {codingChallenges.map((challenge) => (
                      <div key={challenge.id} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-gray-300 transition-all duration-200">
                        {/* Challenge Header */}
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex items-center space-x-4">
                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                              challenge.completed ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'
                            }`}>
                              {challenge.completed ? (
                                <CheckCircle className="w-7 h-7 text-green-600" />
                              ) : (
                                <Code className="w-7 h-7 text-gray-600" />
                              )}
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 mb-1">{challenge.title}</h3>
                              <p className="text-sm text-gray-600 font-medium">{challenge.language}</p>
                            </div>
                          </div>
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${getDifficultyColor(challenge.difficulty)}`}>
                            {challenge.difficulty}
                          </span>
                        </div>

                        <p className="text-gray-700 text-lg leading-relaxed mb-6">{challenge.description}</p>

                        {challenge.completed && (
                          <div className="bg-green-50 rounded-xl p-4 mb-6 border border-green-200">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span className="text-green-700 font-semibold">Completed Successfully</span>
                              <span className="text-green-600 font-bold">Score: {challenge.score}%</span>
                            </div>
                            <div className="flex items-center justify-between text-xs text-green-600">
                              <span>Time: {challenge.timeSpent}</span>
                              <span>Attempts: {challenge.attempts}</span>
                            </div>
                          </div>
                        )}

                        <div className="flex space-x-3">
                          <button
                            onClick={() => handleStartChallenge(challenge.id)}
                            className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-semibold flex items-center justify-center"
                          >
                            {challenge.completed ? (
                              <>
                                <Target className="w-5 h-5 mr-2" />
                                Retry Challenge
                              </>
                            ) : (
                              <>
                                <Play className="w-5 h-5 mr-2" />
                                Start Challenge
                              </>
                            )}
                          </button>
                          {challenge.completed && (
                            <button className="p-3 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-colors">
                              <Award className="w-5 h-5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Practice Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 text-center">
                      <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Code className="w-7 h-7 text-blue-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-2">
                        {codingChallenges.filter(c => c.completed).length}
                      </div>
                      <div className="text-sm font-medium text-gray-600">Challenges Completed</div>
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 text-center">
                      <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <TrendingUp className="w-7 h-7 text-emerald-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-2">
                        {Math.round(codingChallenges.filter(c => c.completed).reduce((sum, c) => sum + (c.score || 0), 0) / codingChallenges.filter(c => c.completed).length) || 0}%
                      </div>
                      <div className="text-sm font-medium text-gray-600">Average Score</div>
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 text-center">
                      <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Clock className="w-7 h-7 text-purple-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-2">
                        {codingChallenges.filter(c => c.timeSpent).reduce((total, c) => {
                          const minutes = parseInt(c.timeSpent?.split(' ')[0] || '0');
                          return total + minutes;
                        }, 0)}
                      </div>
                      <div className="text-sm font-medium text-gray-600">Minutes Practiced</div>
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 text-center">
                      <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Target className="w-7 h-7 text-orange-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-2">
                        {codingChallenges.reduce((total, c) => total + c.attempts, 0)}
                      </div>
                      <div className="text-sm font-medium text-gray-600">Total Attempts</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Skill Assessments Tab */}
              {activeTab === 'assessments' && (
                <div className="space-y-8">
                  <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Skill Assessments</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">Validate your expertise with comprehensive skill tests and earn certificates</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {skillAssessments.map((assessment) => (
                      <div key={assessment.id} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-gray-300 transition-all duration-200">
                        {/* Assessment Header */}
                        <div className="flex items-start justify-between mb-6">
                          <div className="flex items-center space-x-4">
                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                              assessment.status === 'completed' ? 'bg-green-50 border border-green-200' :
                              assessment.status === 'in-progress' ? 'bg-blue-50 border border-blue-200' :
                              'bg-gray-50 border border-gray-200'
                            }`}>
                              {assessment.status === 'completed' ? (
                                <Award className="w-7 h-7 text-green-600" />
                              ) : assessment.status === 'in-progress' ? (
                                <Clock className="w-7 h-7 text-blue-600" />
                              ) : (
                                <Target className="w-7 h-7 text-gray-600" />
                              )}
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 mb-1">{assessment.skill}</h3>
                              <p className="text-sm text-gray-600 font-medium">Assessment</p>
                            </div>
                          </div>
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(assessment.status)}`}>
                            {assessment.status === 'completed' ? 'Completed' :
                             assessment.status === 'in-progress' ? 'In Progress' :
                             'Available'}
                          </span>
                        </div>
                        
                        {/* Assessment Details */}
                        <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                          <div className="bg-gray-50 rounded-xl p-3">
                            <span className="text-gray-600 font-medium">Questions</span>
                            <div className="text-lg font-bold text-gray-900">{assessment.questions}</div>
                          </div>
                          
                          {assessment.status === 'completed' && (
                            <>
                              <div className="bg-green-50 rounded-xl p-3">
                                <span className="text-green-600 font-medium">Score</span>
                                <div className="text-lg font-bold text-green-600">{assessment.score}%</div>
                              </div>
                              <div className="bg-purple-50 rounded-xl p-3">
                                <span className="text-purple-600 font-medium">Badge</span>
                                <div className="text-lg font-bold text-purple-600">{assessment.badge}</div>
                              </div>
                              <div className="bg-blue-50 rounded-xl p-3">
                                <span className="text-blue-600 font-medium">Completed</span>
                                <div className="text-sm font-bold text-blue-600">{new Date(assessment.completedDate!).toLocaleDateString()}</div>
                              </div>
                            </>
                          )}
                          
                          {assessment.status === 'in-progress' && (
                            <div className="bg-blue-50 rounded-xl p-3">
                              <span className="text-blue-600 font-medium">Time spent</span>
                              <div className="text-lg font-bold text-blue-600">{assessment.timeSpent}</div>
                            </div>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3">
                          {assessment.status === 'completed' ? (
                            <div className="grid grid-cols-2 gap-3">
                              <button
                                onClick={() => handleViewCertificate(assessment.skill)}
                                className="px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-semibold flex items-center justify-center"
                              >
                                <Eye className="w-4 h-4 mr-2" />
                                Certificate
                              </button>
                              <button
                                onClick={() => handleStartAssessment(assessment.id)}
                                className="px-4 py-3 border border-primary-600 text-primary-600 rounded-xl hover:bg-primary-50 transition-colors font-semibold flex items-center justify-center"
                              >
                                <Target className="w-4 h-4 mr-2" />
                                Retake
                              </button>
                            </div>
                          ) : assessment.status === 'in-progress' ? (
                            <button
                              onClick={() => handleStartAssessment(assessment.id)}
                              className="w-full px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-semibold flex items-center justify-center"
                            >
                              <Play className="w-5 h-5 mr-2" />
                              Continue Assessment
                            </button>
                          ) : (
                            <button
                              onClick={() => handleStartAssessment(assessment.id)}
                              className="w-full px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-semibold flex items-center justify-center"
                            >
                              <Target className="w-5 h-5 mr-2" />
                              Start Assessment
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Assessment Analytics */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 text-center">
                      <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-7 h-7 text-green-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-2">
                        {skillAssessments.filter(a => a.status === 'completed').length}
                      </div>
                      <div className="text-sm font-medium text-gray-600">Assessments Completed</div>
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 text-center">
                      <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Clock className="w-7 h-7 text-blue-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-2">
                        {skillAssessments.filter(a => a.status === 'in-progress').length}
                      </div>
                      <div className="text-sm font-medium text-gray-600">In Progress</div>
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 text-center">
                      <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Award className="w-7 h-7 text-purple-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-2">
                        {skillAssessments.filter(a => a.badge === 'Expert').length}
                      </div>
                      <div className="text-sm font-medium text-gray-600">Expert Badges</div>
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 text-center">
                      <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <BarChart3 className="w-7 h-7 text-orange-600" />
                      </div>
                      <div className="text-3xl font-bold text-gray-900 mb-2">
                        {Math.round(skillAssessments.filter(a => a.score).reduce((sum, a) => sum + (a.score || 0), 0) / skillAssessments.filter(a => a.score).length) || 0}%
                      </div>
                      <div className="text-sm font-medium text-gray-600">Average Score</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearnPage;