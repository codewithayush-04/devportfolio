import PageLayout from "../components/layout/PageLayout";
import Contact from "../components/sections/Contact";

export default function ContactPage() {
  return (
    <PageLayout
      title="Contact"
      subtitle="Have a project or opportunity? Send a message and I'll get back to you."
    >
      <Contact compact />
    </PageLayout>
  );
}
