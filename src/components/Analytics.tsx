import React, { useMemo } from 'react';
import { BarChart3, TrendingUp, Users, Building2, Target, Brain } from 'lucide-react';
import type { JobDescription, ResumeAnalysis } from '../App';

interface AnalyticsProps {
  jobDescriptions: JobDescription[];
  resumeAnalyses: ResumeAnalysis[];
}

export function Analytics({ jobDescriptions, resumeAnalyses }: AnalyticsProps) {
  const analytics = useMemo(() => {
    if (resumeAnalyses.length === 0) return null;

    // Overall stats
    const totalCandidates = resumeAnalyses.length;
    const avgRelevanceScore = Math.round(resumeAnalyses.reduce((sum, a) => sum + a.relevanceScore, 0) / totalCandidates);
    const avgHardMatch = Math.round(resumeAnalyses.reduce((sum, a) => sum + a.hardMatchScore, 0) / totalCandidates);
    const avgSemanticMatch = Math.round(resumeAnalyses.reduce((sum, a) => sum + a.semanticMatchScore, 0) / totalCandidates);

    // Verdict distribution
    const verdictCounts = resumeAnalyses.reduce((acc, analysis) => {
      acc[analysis.verdict] = (acc[analysis.verdict] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Job performance
    const jobPerformance = jobDescriptions.map(job => {
      const jobAnalyses = resumeAnalyses.filter(a => a.jobId === job.id);
      const avgScore = jobAnalyses.length > 0 
        ? Math.round(jobAnalyses.reduce((sum, a) => sum + a.relevanceScore, 0) / jobAnalyses.length)
        : 0;
      
      return {
        job,
        candidatesCount: jobAnalyses.length,
        avgScore,
        highFitCount: jobAnalyses.filter(a => a.verdict === 'High').length,
      };
    }).sort((a, b) => b.candidatesCount - a.candidatesCount);

    // Top skills analysis
    const skillCounts: Record<string, { matched: number; missing: number }> = {};
    resumeAnalyses.forEach(analysis => {
      analysis.matchedSkills.forEach(skill => {
        if (!skillCounts[skill]) skillCounts[skill] = { matched: 0, missing: 0 };
        skillCounts[skill].matched++;
      });
      analysis.missingSkills.forEach(skill => {
        if (!skillCounts[skill]) skillCounts[skill] = { matched: 0, missing: 0 };
        skillCounts[skill].missing++;
      });
    });

    const topSkills = Object.entries(skillCounts)
      .map(([skill, counts]) => ({
        skill,
        total: counts.matched + counts.missing,
        matchRate: Math.round((counts.matched / (counts.matched + counts.missing)) * 100),
        ...counts,
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 10);

    return {
      totalCandidates,
      avgRelevanceScore,
      avgHardMatch,
      avgSemanticMatch,
      verdictCounts,
      jobPerformance,
      topSkills,
    };
  }, [jobDescriptions, resumeAnalyses]);

  if (!analytics) {
    return (
      <div className="bg-gray-50 rounded-xl p-12 text-center">
        <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
          <BarChart3 className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No Analytics Data</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Upload and analyze resumes to see detailed insights and performance metrics here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Analytics Dashboard</h2>
        <p className="text-gray-600">Insights and trends from resume evaluation data</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <Users className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Candidates</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.totalCandidates}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <TrendingUp className="w-8 h-8 text-green-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Avg Relevance Score</p>
              <p className="text-2xl font-bold text-green-600">{analytics.avgRelevanceScore}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <Target className="w-8 h-8 text-purple-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Avg Hard Match</p>
              <p className="text-2xl font-bold text-purple-600">{analytics.avgHardMatch}%</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center">
            <Brain className="w-8 h-8 text-indigo-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Avg Semantic Match</p>
              <p className="text-2xl font-bold text-indigo-600">{analytics.avgSemanticMatch}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Verdict Distribution */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Candidate Fit Distribution</h3>
          <div className="space-y-3">
            {Object.entries(analytics.verdictCounts).map(([verdict, count]) => {
              const percentage = Math.round((count / analytics.totalCandidates) * 100);
              const colorMap = {
                High: 'bg-green-500',
                Medium: 'bg-amber-500',
                Low: 'bg-red-500',
              };
              
              return (
                <div key={verdict} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded ${colorMap[verdict as keyof typeof colorMap] || 'bg-gray-500'}`} />
                    <span className="font-medium text-gray-700">{verdict} Fit</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">{count} candidates</span>
                    <span className="text-sm font-medium text-gray-900">{percentage}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Job Performance */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Performance</h3>
          <div className="space-y-4">
            {analytics.jobPerformance.slice(0, 5).map((jobData, index) => (
              <div key={jobData.job.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{jobData.job.title}</p>
                  <p className="text-sm text-gray-600">{jobData.job.company}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">{jobData.candidatesCount} candidates</p>
                  <p className="font-medium text-blue-600">{jobData.avgScore}% avg score</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Skills Analysis */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Requested Skills</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {analytics.topSkills.map((skillData) => (
            <div key={skillData.skill} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">{skillData.skill}</span>
                <span className="text-sm text-gray-600">{skillData.matchRate}% match</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${skillData.matchRate}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>{skillData.matched} matched</span>
                <span>{skillData.missing} missing</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}