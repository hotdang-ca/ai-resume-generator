import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ResumeData, PersonalDetails, ExperienceItem, SkillItem, ProjectItem, EducationItem } from '../types';

interface ResumeState {
    resumeData: ResumeData;
    jobDescription: string;
    isGenerating: boolean;

    // Provider specific state
    openAIKey: string;
    perplexityKey: string;
    openAIContent: string;
    perplexityContent: string;

    // Actions
    setPersonalDetails: (details: Partial<PersonalDetails>) => void;
    setProfile: (profile: string) => void;
    setJobDescription: (jd: string) => void;
    setThemeColor: (color: string) => void;
    setIsGenerating: (isGenerating: boolean) => void;

    setOpenAIKey: (key: string) => void;
    setPerplexityKey: (key: string) => void;
    setOpenAIContent: (content: string) => void;
    setPerplexityContent: (content: string) => void;

    // Experience
    addExperience: () => void;
    updateExperience: (id: string, item: Partial<ExperienceItem>) => void;
    removeExperience: (id: string) => void;

    // Skills
    addSkill: () => void;
    updateSkill: (id: string, item: Partial<SkillItem>) => void;
    removeSkill: (id: string) => void;

    // Projects
    addProject: () => void;
    updateProject: (id: string, item: Partial<ProjectItem>) => void;
    removeProject: (id: string) => void;

    // Education
    addEducation: () => void;
    updateEducation: (id: string, item: Partial<EducationItem>) => void;
    removeEducation: (id: string) => void;
}

const initialResumeData: ResumeData = {
    personalDetails: {
        fullName: '',
        role: '',
        email: '',
        phone: '',
        location: '',
        linkedinUrl: '',
        portfolioUrl: '',
    },
    profile: '',
    experience: [],
    skills: [],
    projects: [],
    education: [],
    themeColor: '#2563eb',
};

export const useResumeStore = create<ResumeState>()(
    persist(
        (set) => ({
            resumeData: initialResumeData,
            jobDescription: '',
            isGenerating: false,
            openAIKey: '',
            perplexityKey: '',
            openAIContent: '',
            perplexityContent: '',

            setPersonalDetails: (details) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        personalDetails: { ...state.resumeData.personalDetails, ...details },
                    },
                })),

            setProfile: (profile) =>
                set((state) => ({ resumeData: { ...state.resumeData, profile } })),

            setJobDescription: (jobDescription) => set({ jobDescription }),

            setThemeColor: (themeColor) =>
                set((state) => ({ resumeData: { ...state.resumeData, themeColor } })),

            setIsGenerating: (isGenerating) => set({ isGenerating }),

            setOpenAIKey: (openAIKey) => set({ openAIKey }),
            setPerplexityKey: (perplexityKey) => set({ perplexityKey }),

            setOpenAIContent: (openAIContent) => set({ openAIContent }),
            setPerplexityContent: (perplexityContent) => set({ perplexityContent }),

            // Experience
            addExperience: () =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        experience: [
                            ...state.resumeData.experience,
                            {
                                id: crypto.randomUUID(),
                                title: '',
                                company: '',
                                startDate: '',
                                endDate: '',
                                highlights: [''],
                            },
                        ],
                    },
                })),
            updateExperience: (id, item) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        experience: state.resumeData.experience.map((ex) =>
                            ex.id === id ? { ...ex, ...item } : ex
                        ),
                    },
                })),
            removeExperience: (id) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        experience: state.resumeData.experience.filter((ex) => ex.id !== id),
                    },
                })),

            // Skills
            addSkill: () =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        skills: [
                            ...state.resumeData.skills,
                            { id: crypto.randomUUID(), category: '', items: [] },
                        ],
                    },
                })),
            updateSkill: (id, item) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        skills: state.resumeData.skills.map((sk) =>
                            sk.id === id ? { ...sk, ...item } : sk
                        ),
                    },
                })),
            removeSkill: (id) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        skills: state.resumeData.skills.filter((sk) => sk.id !== id),
                    },
                })),

            // Projects
            addProject: () =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        projects: [
                            ...state.resumeData.projects,
                            { id: crypto.randomUUID(), title: '', url: '', highlights: [''] },
                        ],
                    },
                })),
            updateProject: (id, item) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        projects: state.resumeData.projects.map((pr) =>
                            pr.id === id ? { ...pr, ...item } : pr
                        ),
                    },
                })),
            removeProject: (id) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        projects: state.resumeData.projects.filter((pr) => pr.id !== id),
                    },
                })),

            // Education
            addEducation: () =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        education: [
                            ...state.resumeData.education,
                            {
                                id: crypto.randomUUID(),
                                school: '',
                                degree: '',
                                year: '',
                                description: [''],
                            },
                        ],
                    },
                })),
            updateEducation: (id, item) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        education: state.resumeData.education.map((ed) =>
                            ed.id === id ? { ...ed, ...item } : ed
                        ),
                    },
                })),
            removeEducation: (id) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        education: state.resumeData.education.filter((ed) => ed.id !== id),
                    },
                })),
        }),
        {
            name: 'resume-storage',
        }
    )
);
