import { useState } from "react";
import { skillCategories, skills, type SkillCategory } from "../../data/skills";
import { cn } from "../../utils/helpers";

interface SkillsProps {
  compact?: boolean;
}

export default function Skills({ compact: _compact }: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("languages");

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {skillCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer",
              activeCategory === cat.id
                ? "bg-primary text-white"
                : "border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {skills[activeCategory].map((skill) => (
          <div
            key={skill.name}
            className="card-hover flex flex-col items-center gap-3 py-5 text-center"
          >
            <skill.icon className="h-8 w-8 text-primary dark:text-blue-400" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
