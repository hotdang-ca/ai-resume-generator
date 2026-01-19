
import { Layout } from './components/Layout';
import { PersonalDetailsForm } from './components/forms/PersonalDetailsForm';
import { ProfileForm } from './components/forms/ProfileForm';
import { ExperienceForm } from './components/forms/ExperienceForm';
import { ProjectsForm } from './components/forms/ProjectsForm';
import { SkillsForm } from './components/forms/SkillsForm';
import { EducationForm } from './components/forms/EducationForm';
import { JobDescriptionForm } from './components/forms/JobDescriptionForm';
import { ResumePreview } from './components/ResumePreview';

function App() {
  return (
    <Layout>
      {/* Column 1: Editor */}
      <div className="h-full overflow-y-auto bg-white custom-scrollbar section-fade-in relative z-10">
        <div className="max-w-2xl mx-auto p-8 space-y-10 pb-32">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-900">Your Profile</h2>
            <div className="text-xs font-medium px-2 py-1 bg-gray-100 rounded text-gray-500">Step 1</div>
          </div>

          <p className="text-gray-500 text-sm -mt-6">
            Fill in your career details. This is the source material for the AI to generate your targeted resume.
          </p>

          <div className="space-y-12">
            <PersonalDetailsForm />
            <div className="h-px bg-gray-100" />
            <ProfileForm />
            <div className="h-px bg-gray-100" />
            <ExperienceForm />
            <div className="h-px bg-gray-100" />
            <ProjectsForm />
            <div className="h-px bg-gray-100" />
            <SkillsForm />
            <div className="h-px bg-gray-100" />
            <EducationForm />
          </div>
        </div>
      </div>

      {/* Column 2: Job Description */}
      <div className="h-full overflow-y-auto bg-gray-50/50 custom-scrollbar border-l border-gray-200/50 section-fade-in delay-100">
        <div className="max-w-2xl mx-auto p-8 space-y-10 pb-32">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-gray-900">Target Job</h2>
            <div className="text-xs font-medium px-2 py-1 bg-gray-200/50 rounded text-gray-500">Step 2</div>
          </div>

          <p className="text-gray-500 text-sm -mt-6">
            Paste the job description you are applying for. The AI will align your profile to this role.
          </p>

          <JobDescriptionForm />
        </div>
      </div>

      {/* Column 3: Preview */}
      <div className="h-full overflow-y-auto bg-gray-100/80 custom-scrollbar border-l border-gray-200/50 section-fade-in delay-200">
        <ResumePreview />
      </div>
    </Layout>
  );
}

export default App;
