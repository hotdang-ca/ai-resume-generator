import OpenAI from 'openai';
import type { ResumeData } from '../types';

export type AIProvider = 'openai' | 'perplexity';

const SYSTEM_PROMPT = `
You are an expert resume writer and career coach.
Your task is to tailor a resume and cover letter for a specific job description based on the user's provided career history.

INSTRUCTIONS:
1. Analyze the Job Description to identify key skills and requirements.
2. Select the most relevant experience, skills, and projects from the User Profile.
3. Rewrite bullet points to highlight impact and relevance to the target job.
4. Generate a professional Resume in Markdown format.
5. Generate a brief, compelling Cover Letter in Markdown format.
6. The output must be valid Markdown.
7. Do NOT invent false information. Only use the provided User Profile.
8. Structure the Resume clearly (Header, Summary, Experience, Projects, Skills, Education).
9. For the output format, pay attention that Experience contnet has a bulleted list, and each point should be proceeded with a • character.
10. Use a clean, professional tone.

OUTPUT FORMAT:
# [Full Name]
[Contact Info line]

## Professional Summary
[Content]

## Experience
[Job Title] | [Company] | [Dates]
- [Bullet]

## Projects
...

## Skills
[Skill Category]: [Skill] • [Skill] • (etc)

## Education
...

---

# Cover Letter
[Content]
`;

export const generateResume = async (
    data: ResumeData,
    jobDescription: string,
    apiKey: string,
    provider: AIProvider
): Promise<string> => {

    const userContent = `
  JOB DESCRIPTION:
  ${jobDescription}
  
  USER PROFILE:
  ${JSON.stringify(data, null, 2)}
  `;

    try {
        if (provider === 'openai') {
            const openai = new OpenAI({
                apiKey: apiKey,
                dangerouslyAllowBrowser: true,
            });

            const completion = await openai.chat.completions.create({
                messages: [
                    { role: 'system', content: SYSTEM_PROMPT },
                    { role: 'user', content: userContent }
                ],
                model: 'gpt-4o',
            });

            return completion.choices[0].message.content || "# Error: No content generated.";

        } else if (provider === 'perplexity') {
            // Perplexity API is OpenAI-compatible but uses a different base URL
            const perplexity = new OpenAI({
                apiKey: apiKey,
                baseURL: 'https://api.perplexity.ai',
                dangerouslyAllowBrowser: true,
                defaultHeaders: {
                    'x-stainless-os': null,
                    'x-stainless-runtime': null,
                    'x-stainless-arch': null,
                    'x-stainless-lang': null,
                    'x-stainless-helper-method': null,
                    'x-stainless-timeout': null,
                    'x-stainless-package-version': null,
                    'x-stainless-runtime-version': null,
                    'x-stainless-retry-count': null,
                },
            });

            const completion = await perplexity.chat.completions.create({
                messages: [
                    { role: 'system', content: SYSTEM_PROMPT },
                    { role: 'user', content: userContent }
                ],
                model: 'sonar-pro', // Example Perplexity model
                stream: false,
            });

            return completion.choices[0].message.content || "# Error: No content generated.";
        }

        return "# Error: Invalid Provider";

    } catch (error: any) {
        console.error("AI Generation Error:", error);
        return `# Error Generation Failed\n\n${error.message || 'Unknown error'}`;
    }
};
