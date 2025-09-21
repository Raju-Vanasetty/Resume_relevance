import React, { useState, useMemo } from 'react';
import { Search, Filter, Download, Eye, BarChart3, Users2 } from 'lucide-react';
import { CandidateCard } from './CandidateCard';
import type { JobDescription, ResumeAnalysis } from '../App';

interface DashboardProps {
  jobDescriptions: JobDescription[];
  resumeAnalyses: ResumeAnalysis[];
}

export function Dashboard({ jobDescriptions, resumeAnalyses }: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJobFilter, setSelectedJobFilter] = useState('');
  const [verdictFilter, setVerdictFilter] = useState<'all' | 'High' | 'Medium' | 'Low'>('all');
  const [sortBy, setSortBy] = useState<'score' | 'date'>('score');

  const filteredAndSortedAnalyses = useMemo(() => {
    let filtered = resumeAnalyses.filter(analysis => {
      const matchesSearch = analysis.candidateName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesJob = selectedJobFilter === '' || analysis.jobId === selectedJobFilter;
      const matchesVerdict = verdictFilter === 'all' || analysis.verdict === verdictFilter;
      
      return matchesSearch && matchesJob && matchesVerdict;
    });

    return filtered.sort((a, b) => {
      if (sortBy === 'score') {
        return b.relevanceScore - a.relevanceScore;
      } else {
        return b.uploadedAt.getTime() - a.uploadedAt.getTime();
      }
    });
  }, [resumeAnalyses, searchQuery, selectedJobFilter, verdictFilter, sortBy]);

  const stats = useMemo(() => {
    const total = resumeAnalyses.length;
    const high = resumeAnalyses.filter(a => a.verdict === 'High').length;
    const medium = resumeAnalyses.filter(a => a.verdict === 'Medium').length;
    const low = resumeAnalyses.filter(a => a.verdict === 'Low').length;
    const averageScore = total > 0 ? Math.round(resumeAnalyses.reduce((sum, a) => sum + a.relevanceScore, 0) / total) : 0;

    return { total, high, medium, low, averageScore };
  }, [resumeAnalyses]);

  if (resumeAnalyses.length === 0) {
    return (
      <div className="bg-gray-50 rounded-xl p-12 text-center">
        <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
          <Users2 className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No Candidates Yet</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Start by uploading job descriptions and resumes to see candidate analyses and rankings here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center">
            <Users2 className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Candidates</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
              <BarChart3 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">High Fit</p>
              <p className="text-2xl font-bold text-green-600">{stats.high}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center mr-3">
              <BarChart3 className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Medium Fit</p>
              <p className="text-2xl font-bold text-amber-600">{stats.medium}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3">
              <BarChart3 className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Low Fit</p>
              <p className="text-2xl font-bold text-red-600">{stats.low}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
              <BarChart3 className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Score</p>
              <p className="text-2xl font-bold text-purple-600">{stats.averageScore}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search candidates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <select
              value={selectedJobFilter}
              onChange={(e) => setSelectedJobFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Jobs</option>
              {jobDescriptions.map(job => (
                <option key={job.id} value={job.id}>
                  {job.title} - {job.company}
                </option>
              ))}
            </select>

            <select
              value={verdictFilter}
              onChange={(e) => setVerdictFilter(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Verdicts</option>
              <option value="High">High Fit</option>
              <option value="Medium">Medium Fit</option>
              <option value="Low">Low Fit</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="score">Sort by Score</option>
              <option value="date">Sort by Date</option>
            </select>

            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Candidates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAndSortedAnalyses.map((analysis) => {
          const job = jobDescriptions.find(j => j.id === analysis.jobId);
          return (
            <CandidateCard
              key={analysis.id}
              analysis={analysis}
              job={job}
            />
          );
        })}
      </div>

      {filteredAndSortedAnalyses.length === 0 && resumeAnalyses.length > 0 && (
        <div className="text-center py-12">
          <Eye className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No candidates match your current filters.</p>
        </div>
      )}
    </div>
  );
}