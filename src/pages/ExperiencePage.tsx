import PageLayout, { SectionShell } from "../components/layout/PageLayout";
import InternshipExperience from "../components/sections/InternshipExperience";
import Certifications from "../components/sections/Certifications";
import Services from "../components/sections/Services";
import GitHubSection from "../components/sections/GitHubSection";

export default function ExperiencePage() {
  return (
    <PageLayout
      title="Experience"
      subtitle="Internship projects, certifications, open-source work, and services."
    >
      <SectionShell
        label="Internships"
        title="Internship Projects"
        description="Real-world projects completed during internships at 0001 Cars, Aman Global Enterprises, and KodBud Solutions."
      >
        <InternshipExperience compact />
      </SectionShell>

      <SectionShell label="Credentials" title="Certifications">
        <Certifications compact />
      </SectionShell>

      <SectionShell label="Open Source" title="GitHub">
        <GitHubSection compact />
      </SectionShell>

      <SectionShell label="Freelance" title="Services">
        <Services compact />
      </SectionShell>
    </PageLayout>
  );
}
