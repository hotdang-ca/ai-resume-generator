import React from 'react';
import { useResumeStore } from '../store/useResumeStore';
import { Check } from 'lucide-react';
import { cn } from '../lib/utils';

const COLORS = [
    '#2563eb', // Blue
    '#059669', // Emerald
    '#7c3aed', // Violet
    '#db2777', // Pink
    '#ea580c', // Orange
    '#1e293b', // Slate
];

export const ThemeSelector: React.FC = () => {
    const { resumeData, setThemeColor } = useResumeStore();

    return (
        <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Theme</span>
            <div className="flex gap-1.5">
                {COLORS.map((color) => (
                    <button
                        key={color}
                        onClick={() => setThemeColor(color)}
                        className={cn(
                            "w-6 h-6 rounded-full border border-gray-200 transition-all hover:scale-110 active:scale-95 flex items-center justify-center shadow-sm",
                            resumeData.themeColor === color && "ring-2 ring-offset-2 ring-primary border-transparent"
                        )}
                        style={{ backgroundColor: color }}
                        title={color}
                        aria-label={`Select color ${color}`}
                    >
                        {resumeData.themeColor === color && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                    </button>
                ))}
            </div>
        </div>
    );
};
