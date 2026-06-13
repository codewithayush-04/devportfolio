import PageLayout, { SectionShell } from "../components/layout/PageLayout";
import About from "../components/sections/About";
import Achievements from "../components/sections/Achievements";

export default function AboutPage() {
  return (
    <PageLayout
      title="About Me"
      subtitle="Background, education, and what drives my work as a developer."
    >
      <About compact />
      <SectionShell label="Highlights" title="Achievements">
        <Achievements compact />
      </SectionShell>
    </PageLayout>
  );
}
