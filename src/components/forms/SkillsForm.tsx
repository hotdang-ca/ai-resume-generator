import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Plus, Trash2, X } from 'lucide-react';

export const SkillsForm: React.FC = () => {
    const { resumeData, addSkill, updateSkill, removeSkill } = useResumeStore();

    const handleCreateChip = (skillId: string, value: string) => {
        if (!value.trim()) return;
        const skill = resumeData.skills.find(s => s.id === skillId);
        if (!skill) return;
        updateSkill(skillId, { items: [...skill.items, value.trim()] });
    };

    const handleRemoveChip = (skillId: string, index: number) => {
        const skill = resumeData.skills.find(s => s.id === skillId);
        if (!skill) return;
        const newItems = skill.items.filter((_, i) => i !== index);
        updateSkill(skillId, { items: newItems });
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, skillId: string) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleCreateChip(skillId, e.currentTarget.value);
            e.currentTarget.value = '';
        }
    };

    return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">Skills</h3>
                <button
                    onClick={addSkill}
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                >
                    <Plus className="w-4 h-4" /> Add Category
                </button>
            </div>

            <div className="space-y-4">
                {resumeData.skills.map((skill) => (
                    <div key={skill.id} className="p-4 border border-gray-200 rounded-xl bg-gray-50/30">
                        <div className="flex justify-between items-center mb-3">
                            <input
                                type="text"
                                placeholder="Category (e.g. Frontend)"
                                value={skill.category}
                                onChange={(e) => updateSkill(skill.id, { category: e.target.value })}
                                className="bg-transparent border-none p-0 focus:ring-0 font-medium text-gray-800 placeholder-gray-400"
                            />
                            <button onClick={() => removeSkill(skill.id)} className="text-gray-400 hover:text-red-500">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-2">
                            {skill.items.map((item, idx) => (
                                <div key={idx} className="bg-white border border-gray-200 px-2 py-1 rounded-md text-sm flex items-center gap-1 shadow-sm">
                                    {item}
                                    <button onClick={() => handleRemoveChip(skill.id, idx)} className="text-gray-400 hover:text-red-500">
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                            <input
                                type="text"
                                placeholder="+ Add Skill (Enter)"
                                onKeyDown={(e) => handleKeyDown(e, skill.id)}
                                className="bg-transparent border-none text-sm p-1 focus:ring-0 min-w-[120px]"
                            />
                        </div>
                    </div>
                ))}
                {resumeData.skills.length === 0 && (
                    <div className="text-center py-6 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 text-sm">
                        No skills added yet.
                    </div>
                )}
            </div>
        </div>
    );
};
