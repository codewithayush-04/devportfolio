import { FaGraduationCap, FaRoute, FaBullseye, FaHeart } from "react-icons/fa";

const infoCards = [
  {
    icon: FaGraduationCap,
    title: "Education",
    content: "Currently pursuing graduation with a focus on computer science and software development.",
  },
  {
    icon: FaRoute,
    title: "Skills Journey",
    content: "From C/C++ to web technologies, now specializing in React.js and full-stack development.",
  },
  {
    icon: FaBullseye,
    title: "Career Goals",
    content: "Become a skilled software engineer contributing to impactful, real-world projects.",
  },
  {
    icon: FaHeart,
    title: "Interests",
    content: "Web development, DSA, open-source, and building practical digital solutions.",
  },
];

interface AboutProps {
  compact?: boolean;
}

export default function About({ compact: _compact }: AboutProps) {
  return (
    <div className="space-y-8">
      <div className="card">
        <p className="text-sm font-medium text-primary">Aspiring Software Developer</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Passionate developer building projects with C, C++, Java, HTML, CSS, JavaScript, and
          React.js. Interested in web development, problem solving, and software engineering.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {infoCards.map((card) => (
          <div key={card.title} className="card-hover">
            <div className="mb-3 flex items-center gap-2">
              <card.icon className="h-4 w-4 text-primary" />
              <h4 className="text-sm font-semibold">{card.title}</h4>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {card.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
