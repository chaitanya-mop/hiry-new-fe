import React, { useState, useEffect } from 'react';
import { ArrowLeft, Play, CheckCircle, Clock, Award, Target, Save, Send, Maximize, Minimize, XCircle, Lightbulb, X, Zap, Code2, TestTube } from 'lucide-react';
import Editor from '@monaco-editor/react';
import TimerStrip from '../common/TimerStrip';
import { useChallengeTimer } from '../../hooks/useChallengeTimer';
import Swal from 'sweetalert2';

interface CodingChallengePageProps {
  challengeId: string;
  onBack: () => void;
  onComplete: (score: number) => void;
}

interface TestCase {
  input: string;
  expected: string;
  description: string;
}

interface Challenge {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  language: string;
  description: string;
  instructions: string;
  template: string;
  testCases: TestCase[];
  timeLimit: number; // in minutes
}

const CodingChallengePage: React.FC<CodingChallengePageProps> = ({ 
  challengeId, 
  onBack, 
  onComplete 
}) => {
  const [code, setCode] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<any>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showTestCasesModal, setShowTestCasesModal] = useState(false);
  const [isCodeRunning, setIsCodeRunning] = useState(false);

  // Mock challenge data - in a real app, this would be fetched based on challengeId
  const challenges: Record<string, Challenge> = {
    'array-manipulation': {
      id: 'array-manipulation',
      title: 'Array Manipulation',
      difficulty: 'Medium',
      language: 'javascript',
      description: 'Practice array methods and algorithms',
      instructions: `
## Array Flattening Challenge

Write a function that flattens a nested array of any depth.

### Requirements:
- Function should be named \`flattenArray\`
- Should handle arrays nested to any depth
- Should preserve the order of elements
- Should work with mixed data types

### Example:
\`\`\`javascript
flattenArray([1, [2, 3], [4, [5, 6]]]) // [1, 2, 3, 4, 5, 6]
flattenArray([1, 2, 3]) // [1, 2, 3]
flattenArray([]) // []
\`\`\`
      `,
      template: `function flattenArray(arr) {
  // Your code here
  return [];
}

// Test your function
console.log(flattenArray([1, [2, 3], [4, [5, 6]]]));`,
      testCases: [
        {
          input: '[1, [2, 3], [4, [5, 6]]]',
          expected: '[1, 2, 3, 4, 5, 6]',
          description: 'Nested array with multiple levels'
        },
        {
          input: '[1, 2, 3]',
          expected: '[1, 2, 3]',
          description: 'Already flat array'
        },
        {
          input: '[]',
          expected: '[]',
          description: 'Empty array'
        },
        {
          input: '[[[1]], [2, [3, [4]]]]',
          expected: '[1, 2, 3, 4]',
          description: 'Deeply nested array'
        }
      ],
      timeLimit: 30
    },
    'async-programming': {
      id: 'async-programming',
      title: 'Async Programming',
      difficulty: 'Hard',
      language: 'javascript',
      description: 'Master promises, async/await, and error handling',
      instructions: `
## Async Data Fetcher Challenge

Create an async function that fetches data from multiple sources and handles errors gracefully.

### Requirements:
- Function should be named \`fetchUserData\`
- Should fetch user info and user posts concurrently
- Should handle network errors gracefully
- Should return combined data or error information

### API Endpoints (mock):
- User info: \`/api/users/{id}\`
- User posts: \`/api/users/{id}/posts\`
      `,
      template: `async function fetchUserData(userId) {
  // Your code here
  // Hint: Use Promise.all() for concurrent requests
  return {};
}

// Test your function
fetchUserData(1).then(console.log);`,
      testCases: [
        {
          input: '1',
          expected: '{ user: {...}, posts: [...] }',
          description: 'Valid user ID'
        },
        {
          input: '999',
          expected: '{ error: "User not found" }',
          description: 'Invalid user ID'
        }
      ],
      timeLimit: 45
    },
    'data-structures': {
      id: 'data-structures',
      title: 'Data Structures',
      difficulty: 'Hard',
      language: 'python',
      description: 'Implement common data structures from scratch',
      instructions: `
## Binary Search Tree Challenge

Implement a Binary Search Tree with basic operations.

### Requirements:
- Class should be named \`BinarySearchTree\`
- Implement \`insert\`, \`search\`, and \`inorder\` methods
- Handle duplicate values appropriately
- Maintain BST properties

### Example:
\`\`\`python
bst = BinarySearchTree()
bst.insert(5)
bst.insert(3)
bst.insert(7)
print(bst.inorder())  # [3, 5, 7]
\`\`\`
      `,
      template: `class TreeNode:
    def __init__(self, val=0):
        self.val = val
        self.left = None
        self.right = None

class BinarySearchTree:
    def __init__(self):
        self.root = None
    
    def insert(self, val):
        # Your code here
        pass
    
    def search(self, val):
        # Your code here
        pass
    
    def inorder(self):
        # Your code here
        pass

# Test your implementation
bst = BinarySearchTree()
bst.insert(5)
bst.insert(3)
bst.insert(7)
print(bst.inorder())`,
      testCases: [
        {
          input: 'insert(5), insert(3), insert(7), inorder()',
          expected: '[3, 5, 7]',
          description: 'Basic insertion and traversal'
        },
        {
          input: 'insert(5), search(3)',
          expected: 'False',
          description: 'Search for non-existent value'
        }
      ],
      timeLimit: 60
    }
  };

  const challenge = challenges[challengeId];
  const timeLimitSec = challenge ? challenge.timeLimit * 60 : 1800; // Convert minutes to seconds
  const { state: timer, start: startTimer, reset: resetTimer } = useChallengeTimer(timeLimitSec, challengeId);

  useEffect(() => {
    if (challenge) {
      setCode(challenge.template);
      startTimer();
    }
  }, [challengeId, challenge, startTimer]);

  // Show time up notification when timer reaches 0
  useEffect(() => {
    if (timer.remainingSec === 0 && !isSubmitted && timer.elapsedSec > 0) {
      Swal.fire({
        title: '⏰ Time is up!',
        text: 'Submit your solution or extend time to continue.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Submit Solution',
        cancelButtonText: 'Continue Anyway',
        confirmButtonColor: '#ed0055'
      }).then((result) => {
        if (result.isConfirmed) {
          handleSubmit();
        }
      });
    }
  }, [timer.remainingSec, isSubmitted, timer.elapsedSec]);

  const handleRunCode = async () => {
    setIsRunning(true);
    setIsCodeRunning(true);
    
    // Show running animation
    Swal.fire({
      title: '🚀 Running Your Code...',
      html: `
        <div class="text-center">
          <div class="animate-spin w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p class="text-gray-600">Executing test cases and analyzing your solution</p>
        </div>
      `,
      showConfirmButton: false,
      allowOutsideClick: false,
      background: '#ffffff',
      borderRadius: '16px',
      timer: 2000
    });
    
    // Simulate code execution
    setTimeout(() => {
      const mockResults = {
        passed: Math.floor(Math.random() * challenge.testCases.length) + 1,
        total: challenge.testCases.length,
        logs: [
          'Running test cases...',
          'Test case 1: PASSED',
          'Test case 2: PASSED',
          'Test case 3: FAILED - Expected [1,2,3] but got [1,2]',
          'Execution completed'
        ],
        executionTime: Math.random() * 1000 + 100,
        memoryUsage: Math.random() * 50 + 10
      };
      
      setTestResults(mockResults);
      setIsCodeRunning(false);
      setIsRunning(false);
      setShowTestCasesModal(true);
      
      // Show results with animation
      const passRate = (mockResults.passed / mockResults.total) * 100;
      Swal.fire({
        title: passRate === 100 ? '🎉 All Tests Passed!' : passRate >= 50 ? '✅ Good Progress!' : '💪 Keep Trying!',
        html: `
          <div class="text-center space-y-4">
            <div class="text-6xl font-bold ${passRate === 100 ? 'text-green-600' : passRate >= 50 ? 'text-blue-600' : 'text-orange-600'}">${passRate.toFixed(0)}%</div>
            <p class="text-gray-600">${mockResults.passed} out of ${mockResults.total} test cases passed</p>
            <div class="bg-gray-50 rounded-lg p-4">
              <div class="text-sm text-gray-700">
                <div>⚡ Execution Time: ${mockResults.executionTime.toFixed(0)}ms</div>
                <div>💾 Memory Usage: ${mockResults.memoryUsage.toFixed(1)}MB</div>
              </div>
            </div>
          </div>
        `,
        icon: 'success',
        confirmButtonText: 'View Details',
        confirmButtonColor: '#ed0055',
        background: '#ffffff',
        borderRadius: '16px',
        showClass: {
          popup: 'animate__animated animate__bounceIn animate__faster'
        }
      });
    }, 2000);
  };

  const handleSubmit = () => {
    const score = testResults ? Math.round((testResults.passed / testResults.total) * 100) : 0;
    
    Swal.fire({
      title: '🎯 Submit Solution?',
      html: `
        <div class="text-center">
          <div class="text-4xl font-bold text-primary-600 mb-4">${score}%</div>
          <p class="text-gray-600 mb-4">Are you ready to submit your solution?</p>
          <div class="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p class="text-sm text-blue-800">💡 You can always retry this challenge later to improve your score!</p>
          </div>
        </div>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Submit Solution',
      cancelButtonText: 'Continue Coding',
      confirmButtonColor: '#ed0055',
      background: '#ffffff',
      borderRadius: '16px'
    }).then((result) => {
      if (result.isConfirmed) {
        submitSolution(score);
      }
    });
  };

  const submitSolution = (score: number) => {
    setIsSubmitted(true);
    
    Swal.fire({
      title: '🎉 Solution Submitted!',
      html: `
        <div class="text-center">
          <div class="animate-bounce w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Award className="w-8 h-8 text-primary-600" />
          </div>
          <p class="text-gray-600">Processing your results...</p>
        </div>
      `,
      showConfirmButton: false,
      allowOutsideClick: false,
      background: '#ffffff',
      borderRadius: '16px',
      timer: 1500
    });
    
    setTimeout(() => {
      onComplete(score);
    }, 1500);
  };

  const handleSaveProgress = () => {
    Swal.fire({
      title: '💾 Progress Saved!',
      html: `
        <div class="text-center">
          <div class="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Save className="w-6 h-6 text-blue-600" />
          </div>
          <p class="text-gray-600">Your current solution has been saved. You can continue later from where you left off.</p>
        </div>
      `,
      icon: 'success',
      confirmButtonColor: '#ed0055',
      timer: 3000,
      timerProgressBar: true,
      background: '#ffffff',
      borderRadius: '16px',
      showClass: {
        popup: 'animate__animated animate__fadeInUp animate__faster'
      }
    });
  };

  const TestCasesModal: React.FC = () => {
    if (!showTestCasesModal || !testResults) return null;

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden shadow-2xl animate__animated animate__zoomIn animate__faster">
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-primary-50 to-blue-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                  <TestTube className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Test Results</h2>
                  <p className="text-gray-600">{testResults.passed}/{testResults.total} test cases passed</p>
                </div>
              </div>
              <button
                onClick={() => setShowTestCasesModal(false)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {/* Overall Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-green-50 rounded-xl border border-green-200">
                <div className="text-3xl font-bold text-green-600">{testResults.passed}</div>
                <div className="text-sm text-green-700">Passed</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-xl border border-red-200">
                <div className="text-3xl font-bold text-red-600">{testResults.total - testResults.passed}</div>
                <div className="text-sm text-red-700">Failed</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-200">
                <div className="text-3xl font-bold text-blue-600">{testResults.executionTime.toFixed(0)}ms</div>
                <div className="text-sm text-blue-700">Runtime</div>
              </div>
            </div>

            {/* Test Cases */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900 mb-4">Detailed Results</h3>
              {challenge.testCases.map((testCase, index) => {
                const passed = index < testResults.passed;
                return (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                      passed 
                        ? 'border-green-200 bg-green-50 animate__animated animate__pulse' 
                        : 'border-red-200 bg-red-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-gray-900">Test Case {index + 1}</span>
                      <div className="flex items-center space-x-2">
                        {passed ? (
                          <span className="flex items-center text-green-700 font-medium">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            PASSED
                          </span>
                        ) : (
                          <span className="flex items-center text-red-700 font-medium">
                            <XCircle className="w-4 h-4 mr-1" />
                            FAILED
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{testCase.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-gray-600 font-medium">Input:</span>
                        <code className="block bg-white px-3 py-2 rounded border mt-1 font-mono">{testCase.input}</code>
                      </div>
                      <div>
                        <span className="text-gray-600 font-medium">Expected:</span>
                        <code className="block bg-white px-3 py-2 rounded border mt-1 font-mono">{testCase.expected}</code>
                      </div>
                      {!passed && (
                        <div className="md:col-span-2">
                          <span className="text-red-600 font-medium">Your Output:</span>
                          <code className="block bg-red-50 px-3 py-2 rounded border border-red-200 mt-1 font-mono">
                            {`Error: Expected ${testCase.expected} but got different result`}
                          </code>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Console Output */}
            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 mb-3">Console Output</h3>
              <div className="bg-gray-900 rounded-xl p-4">
                <div className="space-y-1">
                  {testResults.logs.map((log: string, index: number) => (
                    <div key={index} className="text-sm font-mono text-gray-300">
                      <span className="text-green-400">$</span> {log}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <div className="flex justify-between">
              <button
                onClick={() => setShowTestCasesModal(false)}
                className="btn-secondary"
              >
                Continue Coding
              </button>
              <button
                onClick={handleSubmit}
                disabled={testResults.passed === 0}
                className="btn-primary disabled:opacity-50"
              >
                Submit Solution
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (!challenge) {
    return (
      <div className="page-container section-spacing">
        <div className="container-narrow">
          <div className="card-elevated p-8 text-center">
            <h2 className="heading-md mb-4">Challenge Not Found</h2>
            <p className="text-body mb-6">The coding challenge you're looking for doesn't exist.</p>
            <button onClick={onBack} className="btn-primary">
              Back to Learning
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    const score = testResults ? Math.round((testResults.passed / testResults.total) * 100) : 0;
    
    return (
      <div className="page-container section-spacing">
        <div className="container-narrow">
          <div className="card-elevated p-8 text-center">
            <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="w-10 h-10 text-primary-600" />
            </div>
            
            <h1 className="heading-lg mb-3">Challenge Completed!</h1>
            <p className="text-body mb-8">You've successfully completed the {challenge.title} challenge</p>
            
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-3xl font-bold text-primary-600">{score}%</p>
                  <p className="text-sm text-gray-600">Score</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">
                    {testResults?.passed || 0}/{testResults?.total || 0}
                  </p>
                  <p className="text-sm text-gray-600">Tests Passed</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-blue-600">
                    {Math.round(timer.elapsedSec / 60)}
                  </p>
                  <p className="text-sm text-gray-600">Minutes Used</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-4 justify-center">
              <button onClick={onBack} className="btn-primary">
                Back to Learning
              </button>
              <button className="btn-secondary">
                Try Another Challenge
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container section-spacing">
      {/* Header */}
      <div className="flex items-center gap-3 flex-wrap md:flex-nowrap mb-6">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="btn-ghost flex items-center"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Learning
          </button>
        </div>
        <div className="flex-1">
          <div>
            <h1 className="heading-lg">{challenge.title}</h1>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className={`badge whitespace-nowrap ${
                challenge.difficulty === 'Easy' ? 'badge-success' :
                challenge.difficulty === 'Medium' ? 'badge-warning' :
                'badge-error'
              }`}>
                {challenge.difficulty}
              </span>
              <span className="whitespace-nowrap">{challenge.language}</span>
              <span className="whitespace-nowrap">Time Limit: {challenge.timeLimit} minutes</span>
            </div>
          </div>
        </div>
      </div>

      {isFullscreen ? (
        /* Fullscreen Editor */
        <div className="fixed inset-0 z-30 bg-white flex flex-col">
          {/* Fullscreen Header */}
          <div className="flex-shrink-0 p-6 border-b border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setIsFullscreen(false)}
                  className="btn-ghost flex items-center"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Exit Fullscreen
                </button>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{challenge.title}</h3>
                  <p className="text-sm text-gray-600">{challenge.difficulty} • {challenge.language}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="btn-primary flex items-center disabled:opacity-50"
                >
                  {isRunning ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Running...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Run Code
                    </>
                  )}
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!testResults || testResults.passed === 0}
                  className="btn-secondary flex items-center disabled:opacity-50"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Solution
                </button>
              </div>
            </div>
          </div>

          {/* Fullscreen Editor */}
          <div className="flex-1 relative">
            <Editor
              height="100%"
              language={challenge.language}
              value={code}
              onChange={(value) => setCode(value || '')}
              theme="vs-light"
              options={{
                minimap: { enabled: true },
                fontSize: 16,
                lineNumbers: 'on',
                automaticLayout: true,
                tabSize: 2,
                wordWrap: 'on',
                scrollBeyondLastLine: false,
                renderLineHighlight: 'line',
                selectOnLineNumbers: true,
                roundedSelection: false,
                readOnly: false,
                cursorStyle: 'line',
                padding: { top: 20, bottom: 20 }
              }}
            />
            
            {/* Timer Strip - Left Bottom */}
            <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl shadow-lg p-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-primary-600" />
                  <span className={`font-mono text-lg font-bold ${timer.remainingSec <= 300 ? 'text-red-600' : 'text-gray-900'}`}>
                    {Math.floor(timer.remainingSec / 60).toString().padStart(2, '0')}:
                    {(timer.remainingSec % 60).toString().padStart(2, '0')}
                  </span>
                </div>
                {testResults && (
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">
                      {testResults.passed}/{testResults.total} tests passed
                    </span>
                  </div>
                )}
                <button
                  onClick={handleSaveProgress}
                  className="btn-ghost text-sm flex items-center"
                >
                  <Save className="w-4 h-4 mr-1" />
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Instructions Panel */}
          <div className="space-y-4">
            <div className="card-elevated p-6">
              <h2 className="heading-sm mb-4">Challenge Instructions</h2>
              <div className="prose prose-gray max-w-none">
                <div 
                  className="space-y-4"
                  dangerouslySetInnerHTML={{ 
                    __html: challenge.instructions
                      .replace(/## (.*)/g, '<h2 class="text-lg font-semibold text-gray-900 mb-2">$1</h2>')
                      .replace(/### (.*)/g, '<h3 class="text-base font-semibold text-gray-900 mb-2">$1</h3>')
                      .replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-2 py-1 rounded text-sm font-mono">$1</code>')
                      .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="bg-gray-50 p-4 rounded-lg overflow-x-auto"><code class="text-sm font-mono">$2</code></pre>')
                      .replace(/\n/g, '<br>')
                  }} 
                />
              </div>
            </div>

            {/* Quick Test Cases Preview */}
            <div className="card-elevated p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="heading-sm">Test Cases</h3>
                {testResults && (
                  <button
                    onClick={() => setShowTestCasesModal(true)}
                    className="btn-secondary text-sm flex items-center"
                  >
                    <TestTube className="w-4 h-4 mr-2" />
                    View Results
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {challenge.testCases.map((testCase, index) => {
                  const passed = testResults ? index < testResults.passed : false;
                  const pending = !testResults;
                  return (
                    <div key={index} className={`p-3 rounded-lg border transition-all duration-300 ${
                      pending ? 'border-gray-200 bg-gray-50' :
                      passed ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                    }`}>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">Test {index + 1}: {testCase.description}</span>
                        {pending ? (
                          <span className="badge badge-neutral">Pending</span>
                        ) : passed ? (
                          <span className="badge badge-success flex items-center">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Pass
                          </span>
                        ) : (
                          <span className="badge badge-error flex items-center">
                            <XCircle className="w-3 h-3 mr-1" />
                            Fail
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Code Editor Panel */}
          <div className="space-y-6">
            <div className="card-elevated">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Code Editor</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setIsFullscreen(true)}
                      className="btn-ghost"
                      title="Expand editor"
                    >
                      <Maximize className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleRunCode}
                      disabled={isRunning}
                      className="btn-primary flex items-center disabled:opacity-50 relative"
                    >
                      {isRunning ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                          Running...
                        </>
                      ) : (
                        <>
                          <Zap className="w-4 h-4 mr-2" />
                          Run Code
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={!testResults || testResults.passed === 0}
                      className="btn-secondary flex items-center disabled:opacity-50"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Submit
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <div className="border border-gray-300 rounded-lg overflow-hidden">
                  <Editor
                    height="400px"
                    language={challenge.language}
                    value={code}
                    onChange={(value) => setCode(value || '')}
                    theme="vs-light"
                    options={{
                      minimap: { enabled: false },
                      fontSize: 14,
                      lineNumbers: 'on',
                      automaticLayout: true,
                      tabSize: 2,
                      wordWrap: 'on',
                      scrollBeyondLastLine: false,
                      renderLineHighlight: 'line',
                      selectOnLineNumbers: true,
                      roundedSelection: false,
                      readOnly: false,
                      cursorStyle: 'line'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={handleSaveProgress}
                className="btn-secondary flex items-center"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Progress
              </button>
              {testResults && (
                <button
                  onClick={() => setShowTestCasesModal(true)}
                  className="btn-primary flex items-center"
                >
                  <TestTube className="w-4 h-4 mr-2" />
                  View Results
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Timer Strip - Bottom Left for Normal Mode */}
        <div className="fixed bottom-6 left-6 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl shadow-lg p-4 z-40">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-primary-600" />
              <span className={`font-mono text-lg font-bold ${timer.remainingSec <= 300 ? 'text-red-600' : 'text-gray-900'}`}>
                {Math.floor(timer.remainingSec / 60).toString().padStart(2, '0')}:
                {(timer.remainingSec % 60).toString().padStart(2, '0')}
              </span>
            </div>
            {testResults && (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">
                  {testResults.passed}/{testResults.total} tests passed
                </span>
              </div>
            )}
            <button
              onClick={handleSaveProgress}
              className="btn-ghost text-sm flex items-center"
            >
              <Save className="w-4 h-4 mr-1" />
              Save
            </button>
          </div>
        </div>

          {/* Tips Section - Horizontal Card at Bottom */}
          <div className="card-elevated p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-3">💡 Pro Tips for Success</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-start space-x-2">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Zap className="w-3 h-3 text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Test Early & Often</div>
                      <div className="text-gray-600">Run your code frequently to catch issues early</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Target className="w-3 h-3 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Edge Cases Matter</div>
                      <div className="text-gray-600">Consider empty inputs and boundary conditions</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Code2 className="w-3 h-3 text-purple-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Debug Smartly</div>
                      <div className="text-gray-600">Use console.log() to trace your logic</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Save className="w-3 h-3 text-orange-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Save Progress</div>
                      <div className="text-gray-600">Don't lose your work - save regularly</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        {/* Test Cases Modal */}
        <TestCasesModal />
        </>
      )}
    </div>
  );
};

export default CodingChallengePage;