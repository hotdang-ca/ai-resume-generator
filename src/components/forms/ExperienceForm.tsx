import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Plus, Trash2 } from 'lucide-react';

export const ExperienceForm: React.FC = () => {
    const { resumeData, addExperience, updateExperience, removeExperience } = useResumeStore();

    const handleHighlightChange = (expId: string, index: number, value: string) => {
        const exp = resumeData.experience.find(e => e.id === expId);
        if (!exp) return;
        const newHighlights = [...exp.highlights];
        newHighlights[index] = value;
        updateExperience(expId, { highlights: newHighlights });
    };

    const addHighlight = (expId: string) => {
        const exp = resumeData.experience.find(e => e.id === expId);
        if (!exp) return;
        updateExperience(expId, { highlights: [...exp.highlights, ''] });
    };

    const removeHighlight = (expId: string, index: number) => {
        const exp = resumeData.experience.find(e => e.id === expId);
        if (!exp) return;
        const newHighlights = exp.highlights.filter((_, i) => i !== index);
        updateExperience(expId, { highlights: newHighlights });
    };

    return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">Experience</h3>
                <button
                    onClick={addExperience}
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                >
                    <Plus className="w-4 h-4" /> Add Position
                </button>
            </div>

            <div className="space-y-6">
                {resumeData.experience.map((exp, index) => (
                    <div key={exp.id} className="p-4 border border-gray-200 rounded-xl bg-gray-50/30 group transition-all hover:border-primary/20">
                        <div className="flex justify-between items-start mb-4">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Position {index + 1}</span>
                            <button
                                onClick={() => removeExperience(exp.id)}
                                className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                title="Remove Position"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="space-y-1">
                                <input
                                    type="text"
                                    placeholder="Job Title"
                                    value={exp.title}
                                    onChange={(e) => updateExperience(exp.id, { title: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm font-medium"
                                />
                            </div>
                            <div className="space-y-1">
                                <input
                                    type="text"
                                    placeholder="Company"
                                    value={exp.company}
                                    onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                                />
                            </div>
                            <div className="space-y-1">
                                <input
                                    type="text"
                                    placeholder="Start Date (MM/YYYY)"
                                    value={exp.startDate}
                                    onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                                />
                            </div>
                            <div className="space-y-1">
                                <input
                                    type="text"
                                    placeholder="End Date (or Present)"
                                    value={exp.endDate}
                                    onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-medium text-gray-500 uppercase flex justify-between items-center">
                                <span>Highlights</span>
                                <span className="text-[10px] text-gray-400 font-normal">Add impactful achievements</span>
                            </label>
                            {exp.highlights.map((highlight, hIndex) => (
                                <div key={hIndex} className="flex gap-2 items-start group/line">
                                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-300 flex-shrink-0" />
                                    <textarea
                                        value={highlight}
                                        onChange={(e) => handleHighlightChange(exp.id, hIndex, e.target.value)}
                                        className="flex-1 min-h-[40px] px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm resize-y"
                                        rows={1}
                                        placeholder="Led a team of..."
                                    />
                                    <button
                                        onClick={() => removeHighlight(exp.id, hIndex)}
                                        className="mt-2 text-gray-300 hover:text-red-400 opacity-0 group-hover/line:opacity-100 transition-all"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            ))}
                            <button
                                onClick={() => addHighlight(exp.id)}
                                className="text-xs text-primary hover:underline pl-4 mt-1 block"
                            >
                                + Add Highlight
                            </button>
                        </div>
                    </div>
                ))}

                {resumeData.experience.length === 0 && (
                    <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 text-sm">
                        No experience added yet.
                    </div>
                )}
            </div>
        </div>
    );
};
