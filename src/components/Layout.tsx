import React from 'react';

import { useResumeStore } from '../store/useResumeStore';
import { ThemeSelector } from './ThemeSelector';

interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    const { resumeData } = useResumeStore();

    // Apply the theme color to CSS variable
    React.useEffect(() => {
        document.documentElement.style.setProperty('--primary-color', resumeData.themeColor);
    }, [resumeData.themeColor]);

    return (
        <div className="h-screen bg-gray-50 flex flex-col overflow-hidden font-sans text-gray-900">
            <header className="bg-white border-b border-gray-200 flex-shrink-0 px-6 py-4 flex items-center justify-between shadow-sm z-20 relative">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                        <span className="text-white font-bold text-lg">AI</span>
                    </div>
                    <h1 className="text-xl font-bold tracking-tight text-gray-800">Resume<span className="text-primary">Builder</span></h1>
                </div>
                <ThemeSelector />
            </header>

            <main className="flex-1 overflow-hidden relative">
                <div className="h-full grid grid-cols-1 lg:grid-cols-3 divide-x divide-gray-200">
                    {children}
                </div>
            </main>
        </div>
    );
};
