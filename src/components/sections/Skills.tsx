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
                ? "bg-yellow-400 text-black"
                : "border border-[#2a2a3a] text-slate-400 hover:border-yellow-400/40 hover:text-white"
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
            <skill.icon className="h-8 w-8" style={{ color: skill.color }} />
            <span className="text-sm font-medium text-slate-300">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
