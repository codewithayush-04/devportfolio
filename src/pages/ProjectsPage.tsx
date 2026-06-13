import PageLayout from "../components/layout/PageLayout";
import Projects from "../components/sections/Projects";

export default function ProjectsPage() {
  return (
    <PageLayout
      title="Projects"
      subtitle="Selected personal and academic projects showcasing my development skills."
    >
      <Projects compact />
    </PageLayout>
  );
}
