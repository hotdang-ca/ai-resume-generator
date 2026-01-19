import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';

export const ProfileForm: React.FC = () => {
    const { resumeData, setProfile } = useResumeStore();

    return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
            <h3 className="text-lg font-semibold text-gray-800">Professional Summary</h3>
            <p className="text-sm text-gray-500">
                Provide a comprehensive overview of your career, skills, and goals. The AI will condense this based on the job description.
            </p>
            <textarea
                value={resumeData.profile}
                onChange={(e) => setProfile(e.target.value)}
                className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm resize-y"
                placeholder="I am a passionate developer with 5 years of experience..."
            />
        </div>
    );
};
