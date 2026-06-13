import {
  FaProjectDiagram,
  FaCertificate,
  FaBriefcase,
  FaGithub,
  FaCode,
} from "react-icons/fa";
import { useInView, useCounter } from "../../hooks";

const achievements = [
  { icon: FaProjectDiagram, label: "Projects", value: 15, suffix: "+" },
  { icon: FaCertificate, label: "Certifications", value: 4, suffix: "+" },
  { icon: FaBriefcase, label: "Internships", value: 1, suffix: "" },
  { icon: FaGithub, label: "Repositories", value: 20, suffix: "+" },
  { icon: FaCode, label: "Problems Solved", value: 100, suffix: "+" },
];

function StatItem({
  icon: Icon,
  label,
  value,
  suffix,
}: {
  icon: typeof FaProjectDiagram;
  label: string;
  value: number;
  suffix: string;
}) {
  const { ref, isInView } = useInView();
  const count = useCounter(value, 1500, 0, isInView);

  return (
    <div ref={ref} className="card text-center py-5">
      <Icon className="mx-auto mb-2 h-4 w-4 text-primary" />
      <p className="text-xl font-bold text-slate-900 dark:text-white">
        {count}{suffix}
      </p>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  );
}

interface AchievementsProps {
  compact?: boolean;
}

export default function Achievements({ compact: _compact }: AchievementsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {achievements.map((item) => (
        <StatItem key={item.label} {...item} />
      ))}
    </div>
  );
}
