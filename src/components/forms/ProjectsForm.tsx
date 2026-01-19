import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Plus, Trash2, Link as LinkIcon } from 'lucide-react';

export const ProjectsForm: React.FC = () => {
    const { resumeData, addProject, updateProject, removeProject } = useResumeStore();

    const handleHighlightChange = (projId: string, index: number, value: string) => {
        const proj = resumeData.projects.find(p => p.id === projId);
        if (!proj) return;
        const newHighlights = [...proj.highlights];
        newHighlights[index] = value;
        updateProject(projId, { highlights: newHighlights });
    };

    const addHighlight = (projId: string) => {
        const proj = resumeData.projects.find(p => p.id === projId);
        if (!proj) return;
        updateProject(projId, { highlights: [...proj.highlights, ''] });
    };

    const removeHighlight = (projId: string, index: number) => {
        const proj = resumeData.projects.find(p => p.id === projId);
        if (!proj) return;
        const newHighlights = proj.highlights.filter((_, i) => i !== index);
        updateProject(projId, { highlights: newHighlights });
    };

    return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">Projects</h3>
                <button
                    onClick={addProject}
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                >
                    <Plus className="w-4 h-4" /> Add Project
                </button>
            </div>

            <div className="space-y-6">
                {resumeData.projects.map((proj, index) => (
                    <div key={proj.id} className="p-4 border border-gray-200 rounded-xl bg-gray-50/30 group">
                        <div className="flex justify-between items-start mb-4">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Project {index + 1}</span>
                            <button
                                onClick={() => removeProject(proj.id)}
                                className="text-gray-400 hover:text-red-500 transition-colors p-1"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 gap-4 mb-4">
                            <div className="space-y-1">
                                <input
                                    type="text"
                                    placeholder="Project Title"
                                    value={proj.title}
                                    onChange={(e) => updateProject(proj.id, { title: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm font-medium"
                                />
                            </div>
                            <div className="space-y-1 relative">
                                <LinkIcon className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                                <input
                                    type="url"
                                    placeholder="Project URL (optional)"
                                    value={proj.url}
                                    onChange={(e) => updateProject(proj.id, { url: e.target.value })}
                                    className="w-full pl-9 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-medium text-gray-500 uppercase flex justify-between items-center">
                                <span>Highlights</span>
                                <span className="text-[10px] text-gray-400 font-normal">Details & Achievements</span>
                            </label>
                            {proj.highlights.map((highlight, hIndex) => (
                                <div key={hIndex} className="flex gap-2 items-start group/line">
                                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-300 flex-shrink-0" />
                                    <textarea
                                        value={highlight}
                                        onChange={(e) => handleHighlightChange(proj.id, hIndex, e.target.value)}
                                        className="flex-1 min-h-[40px] px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm resize-y"
                                        rows={1}
                                        placeholder="Project detail..."
                                    />
                                    <button
                                        onClick={() => removeHighlight(proj.id, hIndex)}
                                        className="mt-2 text-gray-300 hover:text-red-400 opacity-0 group-hover/line:opacity-100 transition-all"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            ))}
                            <button
                                onClick={() => addHighlight(proj.id)}
                                className="text-xs text-primary hover:underline pl-4 mt-1 block"
                            >
                                + Add Detail
                            </button>
                        </div>
                    </div>
                ))}
                {resumeData.projects.length === 0 && (
                    <div className="text-center py-6 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 text-sm">
                        No projects added.
                    </div>
                )}
            </div>
        </div>
    );
};
