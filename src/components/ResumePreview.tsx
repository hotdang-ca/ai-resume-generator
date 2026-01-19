import React, { useRef, useState } from 'react';
import { useResumeStore } from '../store/useResumeStore';
import { generateResume, type AIProvider } from '../services/ai';
import ReactMarkdown from 'react-markdown';
import { useReactToPrint } from 'react-to-print';
import { Download, Key, Loader2, Sparkles, Printer } from 'lucide-react';
import { cn } from '../lib/utils';

export const ResumePreview: React.FC = () => {
    const {
        resumeData,
        jobDescription,
        isGenerating,
        setIsGenerating,
        openAIKey, setOpenAIKey, openAIContent, setOpenAIContent,
        perplexityKey, setPerplexityKey, perplexityContent, setPerplexityContent
    } = useResumeStore();

    const [activeTab, setActiveTab] = useState<AIProvider>('openai');
    const componentRef = useRef<HTMLDivElement>(null);

    // Derived state based on active tab
    const apiKey = activeTab === 'openai' ? openAIKey : perplexityKey;
    const setApiKey = activeTab === 'openai' ? setOpenAIKey : setPerplexityKey;
    const content = activeTab === 'openai' ? openAIContent : perplexityContent;
    const setContent = activeTab === 'openai' ? setOpenAIContent : setPerplexityContent;

    const handlePrint = useReactToPrint({
        contentRef: componentRef,
        documentTitle: `Resume_${resumeData.personalDetails.fullName.replace(/\s+/g, '_')}_${activeTab}`,
    });

    const handleGenerate = async () => {
        if (!apiKey) {
            alert(`Please enter a ${activeTab === 'openai' ? 'OpenAI' : 'Perplexity'} API Key`);
            return;
        }
        if (!jobDescription) {
            alert("Please paste a Job Description first.");
            return;
        }
        setIsGenerating(true);
        try {
            const markdown = await generateResume(resumeData, jobDescription, apiKey, activeTab);
            console.log(markdown);

            setContent(markdown);
        } catch (e) {
            console.error(e);
            alert("Failed to generate resume. Please check your API key and try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="h-full flex flex-col bg-gray-100">
            {/* Tab Switcher */}
            <div className="bg-white px-6 pt-4 border-b border-gray-200 flex gap-6">
                <button
                    onClick={() => setActiveTab('openai')}
                    className={cn(
                        "pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2",
                        activeTab === 'openai'
                            ? "border-primary text-primary"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                    )}
                >
                    <span>OpenAI GPT-4o</span>
                </button>
                <button
                    onClick={() => setActiveTab('perplexity')}
                    className={cn(
                        "pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2",
                        activeTab === 'perplexity'
                            ? "border-blue-500 text-blue-600"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                    )}
                >
                    <span>Perplexity Sonar</span>
                </button>
            </div>

            {/* Actions Bar */}
            <div className="p-6 bg-white border-b border-gray-200 space-y-4 z-10 shadow-sm">
                {!apiKey ? (
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 text-sm flex items-start gap-2 text-orange-800 animate-in slide-in-from-top-2">
                        <Key className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 space-y-2">
                            <p className="font-medium">{activeTab === 'openai' ? 'OpenAI' : 'Perplexity'} API Key Required</p>
                            <input
                                type="password"
                                placeholder={activeTab === 'openai' ? "sk-..." : "pplx-..."}
                                className="w-full px-3 py-1.5 border border-orange-300 rounded bg-white text-gray-700 text-xs"
                                onChange={(e) => setApiKey(e.target.value)}
                            />
                            <p className="text-xs opacity-70">
                                {activeTab === 'openai'
                                    ? "Your key is stored locally in your browser and sent directly to OpenAI."
                                    : "Your key is stored locally in your browser and sent directly to Perplexity."}
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm flex items-center justify-between gap-2 text-green-800 animate-in slide-in-from-top-2">
                        <div className="flex items-center gap-2">
                            <Key className="w-4 h-4 text-green-600" />
                            <span className="font-medium text-xs">
                                {activeTab === 'openai' ? 'OpenAI' : 'Perplexity'} Key Saved
                            </span>
                        </div>
                        <button
                            onClick={() => setApiKey('')}
                            className="text-xs font-semibold text-green-700 hover:text-green-900 underline"
                        >
                            Change
                        </button>
                    </div>
                )}

                <div className="flex gap-2">
                    <button
                        onClick={handleGenerate}
                        disabled={isGenerating || !apiKey}
                        className={cn(
                            "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-white shadow-md transition-all",
                            isGenerating || !apiKey ? "bg-gray-300 cursor-not-allowed shadow-none" : "bg-primary hover:bg-primary/90 hover:shadow-lg active:scale-95"
                        )}
                    >
                        {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                        {isGenerating ? "Analyzing..." : "Generate Resume"}
                    </button>

                    <button
                        onClick={() => handlePrint && handlePrint()}
                        disabled={!content}
                        className={cn(
                            "px-4 py-2.5 rounded-lg font-medium border border-gray-200 bg-white text-gray-700 shadow-sm transition-all",
                            !content ? "opacity-30 cursor-not-allowed" : "hover:bg-gray-50 hover:text-gray-900 active:scale-95"
                        )}
                        title="Download PDF"
                    >
                        <Download className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Preview Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar relative flex items-start justify-center">
                {content ? (
                    <div className="shadow-2xl bg-white w-full max-w-[21cm] min-h-[29.7cm] p-[1.5cm] md:p-[2cm] animate-in fade-in" ref={componentRef}>
                        <div className="prose prose-sm max-w-none print:prose-xs">
                            <style>{`
                            .resume-content { 
                                font-family: 'Avenir', 'Segoe UI', sans-serif; 
                                font-size: 11pt;
                                --primary-color: ${resumeData.themeColor}; 
                            }
                            .prose h1, .prose h2, .prose h3 { color: var(--primary-color); }
                            .prose h1 { 
                                font-size: 24pt; 
                                border-bottom: 2px solid var(--primary-color); 
                                padding-bottom: 0.5rem; 
                                margin-bottom: 1rem; 
                                line-height: 1.2;
                            }
                            .prose h1 + p {
                                font-size: 9pt;
                                margin-top: -0.25rem;
                                color: #4b5563; 
                            }
                            .prose h2 { 
                                font-size: 18pt;
                                margin-top: 1.5em; 
                                margin-bottom: 0.5em; 
                                font-weight: 700; 
                                text-transform: uppercase; 
                                letter-spacing: 0.05em; 
                                border-bottom: 1px solid #e5e7eb; 
                                padding-bottom: 0.2rem; 
                            }
                            .prose p { margin-bottom: 0.5em; }
                            .prose a { color: var(--primary-color); text-decoration: none; }
                            .prose ul { 
                                margin-top: 0.25em; 
                                margin-bottom: 0.25em; 
                                list-style-type: disc; 
                                padding-left: 1.5em; 
                            }
                            .prose li { 
                                margin-top: 0.1em; 
                                margin-bottom: 0.1em;
                            }
                            .prose li::marker {
                                color: black; 
                            }
                            @media print {
                                body { background: white; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                                .shadow-2xl { box-shadow: none; margin: 0; padding: 0; }
                                @page { margin: 1cm; size: auto; }
                                
                                /* Page Break for Cover Letter */
                                hr { 
                                    break-after: page; 
                                    page-break-after: always;
                                    border: none;
                                    height: 0;
                                    margin: 0;
                                    visibility: hidden;
                                }
                            }
                        `}</style>
                            <div className="resume-content">
                                <ReactMarkdown>{content}</ReactMarkdown>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-400 space-y-4 mt-20">
                        <div className="w-16 h-16 rounded-2xl bg-gray-200/50 flex items-center justify-center">
                            <Printer className="w-8 h-8 opacity-50" />
                        </div>
                        <p className="text-sm font-medium">Ready to generate with {activeTab === 'openai' ? 'OpenAI' : 'Perplexity'}</p>
                    </div>
                )}
            </div>
        </div>
    );
};
