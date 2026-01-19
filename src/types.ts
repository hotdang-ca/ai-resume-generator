export interface PersonalDetails {
    fullName: string;
    role: string;
    email: string;
    phone: string;
    location: string;
    linkedinUrl: string;
    portfolioUrl: string;
}

export interface ExperienceItem {
    id: string;
    title: string;
    company: string;
    startDate: string;
    endDate: string;
    highlights: string[];
}

export interface SkillItem {
    id: string;
    category: string;
    items: string[];
}

export interface ProjectItem {
    id: string;
    title: string;
    url: string;
    highlights: string[];
}

export interface EducationItem {
    id: string;
    school: string;
    degree: string;
    year: string;
    description: string[];
}

export interface ResumeData {
    personalDetails: PersonalDetails;
    profile: string;
    experience: ExperienceItem[];
    skills: SkillItem[];
    projects: ProjectItem[];
    education: EducationItem[];
    themeColor: string;
}
