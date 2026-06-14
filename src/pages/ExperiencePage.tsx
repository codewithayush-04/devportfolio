import PageLayout from "../components/layout/PageLayout";
import InternshipExperience from "../components/sections/InternshipExperience";

export default function ExperiencePage() {
  return (
    <PageLayout
      title="Experience"
      subtitle="KodBud Solutions internship — 4-week frontend development program."
    >
      <InternshipExperience compact />
    </PageLayout>
  );
}
