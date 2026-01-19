import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';

export const PersonalDetailsForm: React.FC = () => {
    const { resumeData, setPersonalDetails } = useResumeStore();
    const { personalDetails } = resumeData;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPersonalDetails({ [name]: value });
    };

    return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                Personal Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase">Full Name</label>
                    <input
                        type="text"
                        name="fullName"
                        value={personalDetails.fullName}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                        placeholder="John Doe"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase">Current Role</label>
                    <input
                        type="text"
                        name="role"
                        value={personalDetails.role}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                        placeholder="Software Engineer"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={personalDetails.email}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                        placeholder="john@example.com"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase">Phone</label>
                    <input
                        type="tel"
                        name="phone"
                        value={personalDetails.phone}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                        placeholder="+1 234 567 890"
                    />
                </div>
                <div className="space-y-1 col-span-full">
                    <label className="text-xs font-medium text-gray-500 uppercase">Location</label>
                    <input
                        type="text"
                        name="location"
                        value={personalDetails.location}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                        placeholder="City, Country"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase">LinkedIn</label>
                    <input
                        type="url"
                        name="linkedinUrl"
                        value={personalDetails.linkedinUrl}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                        placeholder="https://linkedin.com/in/..."
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase">Portfolio / Website</label>
                    <input
                        type="url"
                        name="portfolioUrl"
                        value={personalDetails.portfolioUrl}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                        placeholder="https://..."
                    />
                </div>
            </div>
        </div>
    );
};
