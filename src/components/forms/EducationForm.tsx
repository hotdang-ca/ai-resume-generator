import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Plus, Trash2 } from 'lucide-react';

export const EducationForm: React.FC = () => {
    const { resumeData, addEducation, updateEducation, removeEducation } = useResumeStore();

    return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-700">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">Education</h3>
                <button
                    onClick={addEducation}
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                >
                    <Plus className="w-4 h-4" /> Add Education
                </button>
            </div>

            <div className="space-y-6">
                {resumeData.education.map((edu, index) => (
                    <div key={edu.id} className="p-4 border border-gray-200 rounded-xl bg-gray-50/30 group">
                        <div className="flex justify-between items-start mb-4">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Education {index + 1}</span>
                            <button
                                onClick={() => removeEducation(edu.id)}
                                className="text-gray-400 hover:text-red-500 transition-colors p-1"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
                            <div className="space-y-1">
                                <input
                                    type="text"
                                    placeholder="School / University"
                                    value={edu.school}
                                    onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm font-medium"
                                />
                            </div>
                            <div className="space-y-1">
                                <input
                                    type="text"
                                    placeholder="Degree"
                                    value={edu.degree}
                                    onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                                />
                            </div>
                            <div className="space-y-1 md:col-span-2">
                                <input
                                    type="text"
                                    placeholder="Year (e.g. 2020 - 2024)"
                                    value={edu.year}
                                    onChange={(e) => updateEducation(edu.id, { year: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                                />
                            </div>
                        </div>
                    </div>
                ))}
                {resumeData.education.length === 0 && (
                    <div className="text-center py-6 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 text-sm">
                        No education added.
                    </div>
                )}
            </div>
        </div>
    );
};
