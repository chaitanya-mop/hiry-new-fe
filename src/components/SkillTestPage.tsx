import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, CheckCircle, XCircle, Award, Code } from 'lucide-react';
import Editor from '@monaco-editor/react';

interface SkillTestPageProps {
  skill: string;
  onComplete: () => void;
  onBack: () => void;
}

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const SkillTestPage: React.FC<SkillTestPageProps> = ({ skill, onComplete, onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes
  const [isCompleted, setIsCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [codingAnswer, setCodingAnswer] = useState('');

  // Mock questions - in a real app, these would be fetched based on the skill
  const questions: Question[] = [
    {
      id: 1,
      question: "What is the primary purpose of React hooks?",
      options: [
        "To replace class components entirely",
        "To allow state and lifecycle features in functional components",
        "To improve performance of React applications",
        "To handle routing in React applications"
      ],
      correctAnswer: 1,
      explanation: "React hooks allow you to use state and other React features in functional components, making them more powerful and eliminating the need for class components in many cases."
    },
    {
      id: 2,
      question: "Which hook is used to perform side effects in React?",
      options: [
        "useState",
        "useContext",
        "useEffect",
        "useReducer"
      ],
      correctAnswer: 2,
      explanation: "useEffect is used to perform side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM."
    },
    {
      id: 3,
      question: "What does the dependency array in useEffect control?",
      options: [
        "The order of effect execution",
        "When the effect should re-run",
        "The cleanup function behavior",
        "The component's render cycle"
      ],
      correctAnswer: 1,
      explanation: "The dependency array controls when the effect should re-run. The effect only runs when one of the dependencies has changed between renders."
    },
    {
      id: 4,
      question: "What is the correct way to update state in a functional component?",
      options: [
        "Directly mutating the state variable",
        "Using the setter function from useState",
        "Using this.setState()",
        "Modifying the state object properties"
      ],
      correctAnswer: 1,
      explanation: "In functional components, you should use the setter function returned by useState to update state. Direct mutation of state variables won't trigger re-renders."
    },
    {
      id: 5,
      question: "What is the purpose of the key prop in React lists?",
      options: [
        "To style list items",
        "To help React identify which items have changed",
        "To sort the list items",
        "To validate list data"
      ],
      correctAnswer: 1,
      explanation: "The key prop helps React identify which items have changed, been added, or removed, enabling efficient updates to the DOM."
    }
  ];

  // Add a coding question for demonstration
  const codingQuestion = {
    id: 6,
    question: "Implement a function that removes duplicates from an array",
    type: 'coding',
    template: `function removeDuplicates(arr) {
  // Your code here
  return [];
}`,
    testCases: [
      { input: '[1, 2, 2, 3, 4, 4, 5]', expected: '[1, 2, 3, 4, 5]' },
      { input: '[1, 1, 1]', expected: '[1]' },
      { input: '[]', expected: '[]' }
    ]
  };

  const allQuestions = [
    ...questions,
    codingQuestion
  ];

  useEffect(() => {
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

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleComplete = () => {
    const correctAnswers = selectedAnswers.reduce((count, answer, index) => {
      if (index < questions.length) {
        return answer === questions[index].correctAnswer ? count + 1 : count;
      }
      return count;
    }, 0);
    
    // Add coding question score (simplified - in real app would evaluate code)
    const codingScore = codingAnswer.includes('Set') || codingAnswer.includes('filter') ? 1 : 0;
    const totalCorrect = correctAnswers + codingScore;
    
    const finalScore = Math.round((totalCorrect / allQuestions.length) * 100);
    setScore(finalScore);
    setIsCompleted(true);
    setShowResults(true);
  };

  const getBadgeLevel = (score: number) => {
    if (score >= 90) return { level: 'Expert', color: 'bg-green-50 text-green-600' };
    if (score >= 75) return { level: 'Advanced', color: 'bg-blue-50 text-blue-600' };
    if (score >= 60) return { level: 'Intermediate', color: 'bg-orange-50 text-orange-600' };
    return { level: 'Beginner', color: 'bg-gray-50 text-gray-600' };
  };

  if (showResults) {
    const badge = getBadgeLevel(score);
    const correctAnswers = selectedAnswers.reduce((count, answer, index) => {
      if (index < questions.length) {
        return answer === questions[index].correctAnswer ? count + 1 : count;
      }
      return count;
    }, 0);
    const codingScore = codingAnswer.includes('Set') || codingAnswer.includes('filter') ? 1 : 0;
    const totalCorrect = correctAnswers + codingScore;

    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Award className="w-10 h-10 text-primary-600" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Test Completed!</h1>
          <p className="text-gray-600 mb-8">You've successfully completed the {skill} assessment</p>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-2xl font-bold text-primary-600">{score}%</p>
                <p className="text-sm text-gray-600">Overall Score</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{totalCorrect}/{allQuestions.length}</p>
                <p className="text-sm text-gray-600">Correct Answers</p>
              </div>
              <div>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${badge.color}`}>
                  {badge.level}
                </span>
                <p className="text-sm text-gray-600 mt-1">Skill Level</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <h3 className="text-lg font-semibold text-gray-900">Question Review</h3>
            {questions.map((question, index) => {
              const userAnswer = selectedAnswers[index];
              const isCorrect = userAnswer === question.correctAnswer;
              
              return (
                <div key={question.id} className="text-left border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    {isCorrect ? (
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 mb-2">{question.question}</p>
                      <p className="text-sm text-gray-600 mb-2">
                        Your answer: {question.options[userAnswer]} 
                        {!isCorrect && (
                          <span className="text-red-600"> (Incorrect)</span>
                        )}
                      </p>
                      {!isCorrect && (
                        <p className="text-sm text-green-600 mb-2">
                          Correct answer: {question.options[question.correctAnswer]}
                        </p>
                      )}
                      <p className="text-sm text-gray-500">{question.explanation}</p>
                    </div>
                  </div>
                </div>
              );
            })}
            
            {/* Coding Question Review */}
            <div className="text-left border border-gray-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                {(codingAnswer.includes('Set') || codingAnswer.includes('filter')) ? (
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                )}
                <div className="flex-1">
                  <p className="font-medium text-gray-900 mb-2">{codingQuestion.question}</p>
                  <div className="bg-gray-900 rounded-lg p-3 mb-2">
                    <code className="text-green-400 text-sm">{codingAnswer || 'No code submitted'}</code>
                  </div>
                  <p className="text-sm text-gray-500">
                    Expected solution should use Set() or filter() method to remove duplicates efficiently.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex space-x-4 justify-center">
            <button
              onClick={onComplete}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              View Certificate
            </button>
            <button
              onClick={onBack}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Back to Skills
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestionData = currentQuestion < questions.length 
    ? questions[currentQuestion] 
    : codingQuestion;

  const isCurrentQuestionCoding = currentQuestion >= questions.length;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Skills
        </button>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center text-gray-600">
            <Clock className="w-5 h-5 mr-2" />
            <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
          </div>
          <div className="text-sm text-gray-600">
            Question {currentQuestion + 1} of {allQuestions.length}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-gray-200 rounded-full h-2 mb-8">
        <div
          className="bg-primary-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentQuestion + 1) / allQuestions.length) * 100}%` }}
        />
      </div>

      {/* Test Content */}
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{skill} Assessment</h1>
          <p className="text-gray-600">Choose the best answer for each question</p>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {currentQuestionData.question}
          </h2>

          {isCurrentQuestionCoding ? (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Code className="w-5 h-5 text-blue-600" />
                  <span className="font-medium text-blue-900">Coding Challenge</span>
                </div>
                <p className="text-sm text-blue-800">
                  Implement the function below. Your solution will be tested against multiple test cases.
                </p>
              </div>
              
              <div className="border border-gray-300 rounded-lg overflow-hidden">
                <Editor
                  height="250px"
                  language="javascript"
                  value={codingAnswer || codingQuestion.template}
                  onChange={(value) => setCodingAnswer(value || '')}
                  theme="vs-light"
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: 'on',
                    automaticLayout: true,
                    tabSize: 2,
                    wordWrap: 'on'
                  }}
                />
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Test Cases:</h4>
                <div className="space-y-2">
                  {codingQuestion.testCases.map((testCase, index) => (
                    <div key={index} className="text-sm">
                      <span className="text-gray-600">Input: </span>
                      <code className="bg-white px-2 py-1 rounded">{testCase.input}</code>
                      <span className="text-gray-600 ml-4">Expected: </span>
                      <code className="bg-white px-2 py-1 rounded">{testCase.expected}</code>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {currentQuestionData.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full text-left p-4 border-2 rounded-lg transition-colors ${
                    selectedAnswers[currentQuestion] === index
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                      selectedAnswers[currentQuestion] === index
                        ? 'border-primary-600 bg-primary-600'
                        : 'border-gray-300'
                    }`}>
                      {selectedAnswers[currentQuestion] === index && (
                        <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5" />
                      )}
                    </div>
                    <span className="text-gray-900">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <div className="flex space-x-3">
            <button
              onClick={handleComplete}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Submit Test
            </button>
            <button
              onClick={handleNext}
              disabled={!isCurrentQuestionCoding && selectedAnswers[currentQuestion] === undefined}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentQuestion === allQuestions.length - 1 ? 'Complete' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillTestPage;