import React, { useState } from 'react';
import { User, Building2, Calendar, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import { ScoreCard } from './ScoreCard';
import type { JobDescription, ResumeAnalysis } from '../App';

interface CandidateCardProps {
  analysis: ResumeAnalysis;
  job?: JobDescription;
}

export function CandidateCard({ analysis, job }: CandidateCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getVerdictStyle = (verdict: string) => {
    switch (verdict) {
      case 'High':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Medium':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Low':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 55) return 'text-amber-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{analysis.candidateName}</h3>
              <div className="flex items-center text-sm text-gray-600 mt-1">
                <Building2 className="w-3 h-3 mr-1" />
                {job?.title || 'Unknown Position'}
              </div>
            </div>
          </div>
          
          <div className={`text-3xl font-bold ${getScoreColor(analysis.relevanceScore)}`}>
            {analysis.relevanceScore}%
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getVerdictStyle(analysis.verdict)}`}>
            {analysis.verdict} Fit
          </div>
          
          <div className="flex items-center text-xs text-gray-500">
            <Calendar className="w-3 h-3 mr-1" />
            {analysis.uploadedAt.toLocaleDateString()}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="text-center p-2 bg-blue-50 rounded">
            <div className="text-sm font-medium text-blue-900">Hard Match</div>
            <div className={`text-lg font-bold ${getScoreColor(analysis.hardMatchScore)}`}>
              {analysis.hardMatchScore}%
            </div>
          </div>
          <div className="text-center p-2 bg-purple-50 rounded">
            <div className="text-sm font-medium text-purple-900">Semantic</div>
            <div className={`text-lg font-bold ${getScoreColor(analysis.semanticMatchScore)}`}>
              {analysis.semanticMatchScore}%
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-center py-2 text-blue-600 hover:text-blue-700 border-t border-gray-100 transition-colors"
        >
          <Eye className="w-4 h-4 mr-2" />
          <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 ml-2" />
          ) : (
            <ChevronDown className="w-4 h-4 ml-2" />
          )}
        </button>
      </div>

      {isExpanded && (
        <div className="border-t border-gray-100 p-6">
          <ScoreCard analysis={analysis} />
        </div>
      )}
    </div>
  );
}