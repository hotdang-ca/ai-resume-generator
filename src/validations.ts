import { z } from 'zod';

export const personalDetailsSchema = z.object({
    fullName: z.string().min(1, "Full name is required"),
    role: z.string().min(1, "Current role is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(1, "Phone number is required"),
    location: z.string().min(1, "Location is required"),
    linkedinUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
    portfolioUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
});

export const experienceSchema = z.object({
    title: z.string().min(1, "Title is required"),
    company: z.string().min(1, "Company is required"),
    startDate: z.string().min(1, "Start date is required"),
    endDate: z.string().min(1, "End date is required"),
});

export const skillSchema = z.object({
    category: z.string().min(1, "Category is required"),
});

export const projectSchema = z.object({
    title: z.string().min(1, "Title is required"),
    url: z.string().url("Invalid URL").optional().or(z.literal("")),
});

export const educationSchema = z.object({
    school: z.string().min(1, "School is required"),
    degree: z.string().min(1, "Degree is required"),
    year: z.string().min(1, "Year is required"),
});
