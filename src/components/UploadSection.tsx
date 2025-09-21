import React, { useState } from 'react';
import { JobUploadForm } from './JobUploadForm';
import { ResumeUploadForm } from './ResumeUploadForm';
import { JobCard } from './JobCard';
import { FileText, Briefcase } from 'lucide-react';
import type { JobDescription, ResumeAnalysis } from '../App';

interface UploadSectionProps {
  jobDescriptions: JobDescription[];
  onJobUpload: (job: Omit<JobDescription, 'id' | 'uploadedAt' | 'resumeCount'>) => void;
  onResumeAnalysis: (analysis: Omit<ResumeAnalysis, 'id' | 'uploadedAt'>) => void;
}

export function UploadSection({ jobDescriptions, onJobUpload, onResumeAnalysis }: UploadSectionProps) {
  const [uploadMode, setUploadMode] = useState<'job' | 'resume'>('job');

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Automated Resume Evaluation Platform
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Upload job descriptions and resumes to get AI-powered relevance scoring, 
          skill gap analysis, and personalized improvement recommendations.
        </p>
      </div>

      {/* Upload Mode Toggle */}
      <div className="flex justify-center">
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setUploadMode('job')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              uploadMode === 'job'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Upload Job Description</span>
          </button>
          <button
            onClick={() => setUploadMode('resume')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              uploadMode === 'resume'
                ? 'bg-white text-blue-700 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Upload Resume</span>
          </button>
        </div>
      </div>

      {/* Upload Forms */}
      <div className="max-w-4xl mx-auto">
        {uploadMode === 'job' ? (
          <JobUploadForm onSubmit={onJobUpload} />
        ) : (
          <ResumeUploadForm 
            jobDescriptions={jobDescriptions}
            onAnalysisComplete={onResumeAnalysis}
          />
        )}
      </div>

      {/* Active Job Listings */}
      {jobDescriptions.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Briefcase className="w-5 h-5 mr-2 text-blue-600" />
            Active Job Postings ({jobDescriptions.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobDescriptions.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}