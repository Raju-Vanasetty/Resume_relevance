import React, { useState } from 'react';
import { Header } from './components/Header';
import { UploadSection } from './components/UploadSection';
import { Dashboard } from './components/Dashboard';
import { Analytics } from './components/Analytics';

export type Tab = 'upload' | 'dashboard' | 'analytics';

export interface JobDescription {
  id: string;
  title: string;
  company: string;
  location: string;
  requirements: string[];
  preferredSkills: string[];
  uploadedAt: Date;
  resumeCount: number;
}

export interface ResumeAnalysis {
  id: string;
  candidateName: string;
  jobId: string;
  relevanceScore: number;
  verdict: 'High' | 'Medium' | 'Low';
  hardMatchScore: number;
  semanticMatchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  recommendations: string[];
  uploadedAt: Date;
}

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('upload');
  const [jobDescriptions, setJobDescriptions] = useState<JobDescription[]>([]);
  const [resumeAnalyses, setResumeAnalyses] = useState<ResumeAnalysis[]>([]);

  const handleJobUpload = (job: Omit<JobDescription, 'id' | 'uploadedAt' | 'resumeCount'>) => {
    const newJob: JobDescription = {
      ...job,
      id: Date.now().toString(),
      uploadedAt: new Date(),
      resumeCount: 0,
    };
    setJobDescriptions(prev => [newJob, ...prev]);
  };

  const handleResumeAnalysis = (analysis: Omit<ResumeAnalysis, 'id' | 'uploadedAt'>) => {
    const newAnalysis: ResumeAnalysis = {
      ...analysis,
      id: Date.now().toString(),
      uploadedAt: new Date(),
    };
    setResumeAnalyses(prev => [newAnalysis, ...prev]);
    
    // Update job resume count
    setJobDescriptions(prev => prev.map(job => 
      job.id === analysis.jobId 
        ? { ...job, resumeCount: job.resumeCount + 1 }
        : job
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'upload' && (
          <UploadSection
            jobDescriptions={jobDescriptions}
            onJobUpload={handleJobUpload}
            onResumeAnalysis={handleResumeAnalysis}
          />
        )}
        
        {activeTab === 'dashboard' && (
          <Dashboard
            jobDescriptions={jobDescriptions}
            resumeAnalyses={resumeAnalyses}
          />
        )}
        
        {activeTab === 'analytics' && (
          <Analytics
            jobDescriptions={jobDescriptions}
            resumeAnalyses={resumeAnalyses}
          />
        )}
      </main>
    </div>
  );
}

export default App;