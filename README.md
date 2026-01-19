# AI Resume Generator

This is a local-first single page application designed to help create tailored resumes and cover letters using AI. It uses a three-column layout to manage your profile data, the target job description, and the generated output in one view.

## Features

*   **Profile Management**: A structured form to input personal details, experience, projects, skills, and education. All data is persisted locally in the browser so you do not lose your progress.
*   **Targeted Generation**: Paste a job description to generate a resume and cover letter specifically aligned with that role.
*   **AI Integration**: Supports both OpenAI (GPT-4o) and Perplexity (Sonar Pro) models. You can switch between them using a tabbed interface to compare results.
*   **Privacy**: Your API keys are stored in your browser's local storage and are only used to make direct requests to the AI providers. No data is sent to any intermediate server.
*   **PDF Export**: Built-in PDF generation that produces a clean, professional document using Avenir typography. The export respects your chosen theme color and formats the cover letter on a separate page.

## Getting Started

### Prerequisites

*   Node.js (v20 or higher recommended)
*   npm

### Installation

1.  Clone the repository.
2.  Install the dependencies:

    ```bash
    npm install
    ```

### Running the Application

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to the localhost URL provided in the terminal (typically http://localhost:5173).

## Usage

1.  **Fill out your profile**: Complete the forms in the first column. The more detail you provide, the better the AI can tailor the result.
2.  **Add a job description**: Paste the text of the job posting you are interested in into the middle column.
3.  **Configure AI**: In the right column, select your preferred AI provider (OpenAI or Perplexity) and enter your API key.
4.  **Generate**: Click the "Generate Resume" button.
5.  **Review and Print**: Review the generated markdown. You can make manual edits if needed (future feature), then click the download button to save as a PDF.
