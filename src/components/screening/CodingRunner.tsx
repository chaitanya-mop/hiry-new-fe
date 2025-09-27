import React, { useState } from "react";
import { Play, CheckCircle, Clock, Cpu, BarChart3, Code } from "lucide-react";
import Editor from "@monaco-editor/react";
import { runCode, getAIChecks } from "../../lib/api";
import { CodingResult, AIChecks } from "../../types/screening";

interface CodingRunnerProps {
  language: string;
  template: string;
  testCases: Array<{ input: string; expectedOutput: string; description: string }>;
  onCodeChange: (code: string) => void;
}

const CodingRunner: React.FC<CodingRunnerProps> = ({
  language,
  template,
  testCases,
  onCodeChange,
}) => {
  const [code, setCode] = useState(template);
  const [isRunning, setIsRunning] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<CodingResult | null>(null);
  const [aiChecks, setAiChecks] = useState<AIChecks | null>(null);

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    onCodeChange(newCode);
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    try {
      const r = await runCode(code, language, testCases);
      setResult(r);
    } catch (error) {
      console.error("Failed to run code:", error);
    } finally {
      setIsRunning(false);
    }
  };

  const handleAIAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const checks = await getAIChecks(code, language);
      setAiChecks(checks);
    } catch (error) {
      console.error("Failed to run AI checks:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getEfficiencyColor = (tier: string) => {
    switch (tier) {
      case "T1":
        return "text-green-600 bg-green-50";
      case "T2":
        return "text-blue-600 bg-blue-50";
      case "T3":
        return "text-orange-600 bg-orange-50";
      default:
        return "text-red-600 bg-red-50";
    }
  };

  const getRiskColor = (risk: number) => {
    if (risk < 0.3) return "text-green-600 bg-green-50";
    if (risk < 0.6) return "text-orange-600 bg-orange-50";
    return "text-red-600 bg-red-50";
  };

  return (
    <div className="space-y-6">
      {/* Code Editor */}
      <div className="bg-white rounded-2xl shadow-sm border">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 flex items-center">
              <Code className="w-5 h-5 mr-2" />
              Code Editor ({language})
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={handleRunCode}
                disabled={isRunning}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors font-medium flex items-center"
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
                onClick={handleAIAnalysis}
                disabled={isAnalyzing}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 transition-colors font-medium flex items-center"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <BarChart3 className="w-4 h-4 mr-2" />
                    AI Analysis
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="border border-gray-300 rounded-lg overflow-hidden">
            <Editor
              height="300px"
              language={language}
              value={code}
              onChange={(value) => handleCodeChange(value || "")}
              theme="vs-light"
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: "on",
                roundedSelection: false,
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
                insertSpaces: true,
                wordWrap: "on",
                contextmenu: true,
                selectOnLineNumbers: true,
                glyphMargin: false,
                folding: true,
                lineDecorationsWidth: 0,
                lineNumbersMinChars: 3,
                renderLineHighlight: "line",
                scrollbar: {
                  vertical: "visible",
                  horizontal: "visible",
                  useShadows: false,
                  verticalHasArrows: false,
                  horizontalHasArrows: false,
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Test Cases */}
      <div className="bg-white rounded-2xl shadow-sm border p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Test Cases</h3>
        <div className="space-y-3">
          {testCases.map((testCase, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded-lg">
              <div className="text-sm">
                <div className="font-medium text-gray-900 mb-1">{testCase.description}</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-gray-600">Input: </span>
                    <code className="bg-white px-2 py-1 rounded">{testCase.input}</code>
                  </div>
                  <div>
                    <span className="text-gray-600">Expected: </span>
                    <code className="bg-white px-2 py-1 rounded">{testCase.expectedOutput}</code>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Test Results */}
      {result && (
        <div className="bg-white rounded-2xl shadow-sm border p-6">
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold text-gray-900">Test Results</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-900">Tests Passed</span>
              </div>
              <div className="text-2xl font-bold text-green-600 mt-1">
                {result.passed}/{result.total}
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-900">Execution Time</span>
              </div>
              <div className="text-2xl font-bold text-blue-600 mt-1">
                {result.executionTime.toFixed(0)}ms
              </div>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-center space-x-2">
                <Cpu className="w-5 h-5 text-purple-600" />
                <span className="font-medium text-purple-900">Memory Usage</span>
              </div>
              <div className="text-2xl font-bold text-purple-600 mt-1">
                {result.memoryUsage.toFixed(1)}MB
              </div>
            </div>
          </div>

          {/* Execution Logs */}
          <div className="bg-gray-900 rounded-lg p-4">
            <h4 className="text-white font-medium mb-2">Execution Logs</h4>
            <div className="space-y-1">
              {result.logs.map((log, index) => (
                <div key={index} className="text-sm font-mono text-gray-300">
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* AI Analysis Results */}
      {aiChecks && (
        <div className="bg-white rounded-2xl shadow-sm border p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-gray-900">AI Code Analysis</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-600">Originality</span>
                <span className="font-medium text-gray-900">
                  {(aiChecks.originality * 100).toFixed(1)}%
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-600">Efficiency Tier</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getEfficiencyColor(
                    aiChecks.efficiencyTier
                  )}`}
                >
                  {aiChecks.efficiencyTier}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-600">Copy-Paste Risk</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(
                    aiChecks.copyPasteRisk
                  )}`}
                >
                  {(aiChecks.copyPasteRisk * 100).toFixed(1)}%
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-600">Structure Score</span>
                <span className="font-medium text-gray-900">
                  {(aiChecks.structureScore * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          {/* Code Quality Indicator */}
          <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-900">Overall Code Quality</span>
              <span className="text-lg font-bold text-purple-600">
                {(aiChecks.codeQuality * 100).toFixed(0)}%
              </span>
            </div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${aiChecks.codeQuality * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CodingRunner;
