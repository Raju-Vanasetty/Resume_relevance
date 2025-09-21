import React from 'react';
import { Building2, MapPin, Users, Calendar } from 'lucide-react';
import type { JobDescription } from '../App';

interface JobCardProps {
  job: JobDescription;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-gray-900 text-lg">{job.title}</h3>
          <div className="flex items-center text-sm text-gray-600 mt-1">
            <Building2 className="w-4 h-4 mr-1" />
            {job.company}
          </div>
        </div>
        <div className="flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
          <Users className="w-3 h-3 mr-1" />
          {job.resumeCount}
        </div>
      </div>

      {job.location && (
        <div className="flex items-center text-sm text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          {job.location}
        </div>
      )}

      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Required Skills:</h4>
        <div className="flex flex-wrap gap-1">
          {job.requirements.slice(0, 3).map((skill, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs"
            >
              {skill}
            </span>
          ))}
          {job.requirements.length > 3 && (
            <span className="text-xs text-gray-500 px-2 py-1">
              +{job.requirements.length - 3} more
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-100 pt-3">
        <div className="flex items-center">
          <Calendar className="w-3 h-3 mr-1" />
          {job.uploadedAt.toLocaleDateString()}
        </div>
        <span>ID: {job.id.slice(-8)}</span>
      </div>
    </div>
  );
}