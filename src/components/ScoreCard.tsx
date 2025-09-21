import React from 'react';
import { Trophy, Target, Brain, CheckCircle, XCircle, Lightbulb } from 'lucide-react';
import type { ResumeAnalysis } from '../App';

interface ScoreCardProps {
  analysis: ResumeAnalysis;
}

export function ScoreCard({ analysis }: ScoreCardProps) {
  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'High': return 'text-green-700 bg-green-100 border-green-200';
      case 'Medium': return 'text-amber-700 bg-amber-100 border-amber-200';
      case 'Low': return 'text-red-700 bg-red-100 border-red-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 55) return 'text-amber-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6">
      <div className="text-center border-b border-gray-100 pb-6">
        <div className="flex items-center justify-center mb-4">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold ${
            analysis.relevanceScore >= 75 ? 'bg-green-100 text-green-600' :
            analysis.relevanceScore >= 55 ? 'bg-amber-100 text-amber-600' :
            'bg-red-100 text-red-600'
          }`}>
            {analysis.relevanceScore}%
          </div>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{analysis.candidateName}</h3>
        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getVerdictColor(analysis.verdict)}`}>
          <Trophy className="w-4 h-4 mr-1" />
          {analysis.verdict} Suitability
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Target className="w-5 h-5 text-blue-600 mr-2" />
            <span className="font-medium text-blue-900">Hard Match</span>
          </div>
          <div className={`text-2xl font-bold ${getScoreColor(analysis.hardMatchScore)}`}>
            {analysis.hardMatchScore}%
          </div>
          <p className="text-xs text-blue-700 mt-1">Keyword & Skill Matching</p>
        </div>

        <div className="bg-purple-50 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Brain className="w-5 h-5 text-purple-600 mr-2" />
            <span className="font-medium text-purple-900">Semantic Match</span>
          </div>
          <div className={`text-2xl font-bold ${getScoreColor(analysis.semanticMatchScore)}`}>
            {analysis.semanticMatchScore}%
          </div>
          <p className="text-xs text-purple-700 mt-1">AI Context Understanding</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h4 className="flex items-center font-medium text-gray-900 mb-3">
            <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
            Matched Skills ({analysis.matchedSkills.length})
          </h4>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {analysis.matchedSkills.map((skill, index) => (
              <span
                key={index}
                className="inline-block bg-green-100 text-green-800 px-2 py-1 rounded text-xs mr-1 mb-1"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="flex items-center font-medium text-gray-900 mb-3">
            <XCircle className="w-5 h-5 text-red-600 mr-2" />
            Missing Skills ({analysis.missingSkills.length})
          </h4>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {analysis.missingSkills.map((skill, index) => (
              <span
                key={index}
                className="inline-block bg-red-100 text-red-800 px-2 py-1 rounded text-xs mr-1 mb-1"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h4 className="flex items-center font-medium text-gray-900 mb-3">
          <Lightbulb className="w-5 h-5 text-amber-600 mr-2" />
          Personalized Recommendations
        </h4>
        <ul className="space-y-2">
          {analysis.recommendations.map((recommendation, index) => (
            <li key={index} className="flex items-start text-sm text-gray-700">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-2 mr-2 flex-shrink-0" />
              {recommendation}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}