import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Briefcase } from 'lucide-react';

export const JobDescriptionForm: React.FC = () => {
    const { jobDescription, setJobDescription } = useResumeStore();

    return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Briefcase className="w-4 h-4 text-primary" />
                <span>Job Details</span>
            </label>
            <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full h-[600px] px-4 py-4 border-2 border-dashed border-gray-300 rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm resize-none bg-gray-50/50 hover:bg-white focus:bg-white leading-relaxed custom-scrollbar"
                placeholder="Paste the full job description here. The AI will analyze this to highlight your most relevant experience..."
            />
        </div>
    );
};
