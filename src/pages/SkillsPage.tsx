import PageLayout from "../components/layout/PageLayout";
import Skills from "../components/sections/Skills";

export default function SkillsPage() {
  return (
    <PageLayout
      title="Skills"
      subtitle="Technologies and tools I use to build applications."
    >
      <Skills compact />
    </PageLayout>
  );
}
