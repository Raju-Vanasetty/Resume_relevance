import React, { useState } from 'react';
import { Upload, FileText, Zap, Clock } from 'lucide-react';
import { ScoreCard } from './ScoreCard';
import type { JobDescription, ResumeAnalysis } from '../App';

interface ResumeUploadFormProps {
  jobDescriptions: JobDescription[];
  onAnalysisComplete: (analysis: Omit<ResumeAnalysis, 'id' | 'uploadedAt'>) => void;
}

export function ResumeUploadForm({ jobDescriptions, onAnalysisComplete }: ResumeUploadFormProps) {
  const [selectedJobId, setSelectedJobId] = useState('');
  const [candidateName, setCandidateName] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = e.target.files?.[0];
    if (uploadedFile) {
      setFile(uploadedFile);
    }
  };

  const simulateAIAnalysis = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const selectedJob = jobDescriptions.find(job => job.id === selectedJobId);
    if (!selectedJob || !candidateName) return;

    // Generate mock analysis results
    const hardMatchScore = Math.floor(Math.random() * 40) + 30; // 30-70
    const semanticMatchScore = Math.floor(Math.random() * 40) + 40; // 40-80
    const relevanceScore = Math.round((hardMatchScore + semanticMatchScore) / 2);
    
    const verdict = relevanceScore >= 75 ? 'High' : relevanceScore >= 55 ? 'Medium' : 'Low';
    
    const allSkills = [...selectedJob.requirements, ...selectedJob.preferredSkills];
    const matchedSkills = allSkills.slice(0, Math.floor(allSkills.length * 0.6));
    const missingSkills = allSkills.slice(matchedSkills.length);

    const recommendations = [
      "Consider adding more specific project examples related to the job requirements",
      "Highlight quantifiable achievements and impact metrics",
      "Include relevant certifications to strengthen your profile",
      "Expand on technical skills with practical implementation examples"
    ].slice(0, Math.floor(Math.random() * 3) + 2);

    const mockAnalysis: ResumeAnalysis = {
      id: Date.now().toString(),
      candidateName,
      jobId: selectedJobId,
      relevanceScore,
      verdict,
      hardMatchScore,
      semanticMatchScore,
      matchedSkills,
      missingSkills,
      recommendations,
      uploadedAt: new Date(),
    };

    setAnalysis(mockAnalysis);
    setIsAnalyzing(false);
    onAnalysisComplete(mockAnalysis);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (file && selectedJobId && candidateName) {
      simulateAIAnalysis();
    }
  };

  const resetForm = () => {
    setFile(null);
    setCandidateName('');
    setSelectedJobId('');
    setAnalysis(null);
    const fileInput = document.getElementById('resume-file') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  };

  if (jobDescriptions.length === 0) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-8 text-center">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FileText className="w-8 h-8 text-amber-600" />
        </div>
        <h3 className="text-lg font-semibold text-amber-900 mb-2">No Job Descriptions Available</h3>
        <p className="text-amber-700">
          Please upload at least one job description before uploading resumes for analysis.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
          <Upload className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-gray-900">Resume Analysis</h3>
          <p className="text-sm text-gray-600">Upload a resume for AI-powered relevance scoring</p>
        </div>
      </div>

      {!analysis ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Job Position *
            </label>
            <select
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              required
            >
              <option value="">Choose a job position...</option>
              {jobDescriptions.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title} - {job.company} ({job.location || 'Location not specified'})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Candidate Name *
            </label>
            <input
              type="text"
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
              placeholder="Enter candidate's full name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Resume *
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-400 transition-colors">
              <input
                id="resume-file"
                type="file"
                accept=".pdf,.docx,.doc"
                onChange={handleFileUpload}
                className="hidden"
                required
              />
              <label htmlFor="resume-file" className="cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-lg font-medium text-gray-600 mb-2">
                  {file ? file.name : 'Click to upload resume'}
                </p>
                <p className="text-sm text-gray-500">
                  Support for PDF, DOC, and DOCX files up to 10MB
                </p>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={isAnalyzing || !file || !selectedJobId || !candidateName}
            className={`w-full py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center ${
              isAnalyzing
                ? 'bg-green-400 text-white cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            {isAnalyzing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                <span>Analyzing Resume...</span>
              </>
            ) : (
              <>
                <Zap className="w-5 h-5 mr-2" />
                <span>Start AI Analysis</span>
              </>
            )}
          </button>

          {isAnalyzing && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center text-blue-700">
                <Clock className="w-5 h-5 mr-2" />
                <span className="font-medium">AI Processing in Progress...</span>
              </div>
              <div className="mt-2 text-sm text-blue-600">
                • Extracting text and parsing resume structure<br/>
                • Running keyword matching and semantic analysis<br/>
                • Generating relevance score and recommendations
              </div>
            </div>
          )}
        </form>
      ) : (
        <div className="space-y-6">
          <ScoreCard analysis={analysis} />
          
          <div className="flex space-x-4">
            <button
              onClick={resetForm}
              className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              Analyze Another Resume
            </button>
            <button
              onClick={() => window.print()}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Export Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}