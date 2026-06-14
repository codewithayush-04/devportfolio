import { Link } from "react-router-dom";
import type { ReactNode } from "react";

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export default function PageLayout({ title, subtitle, children }: PageLayoutProps) {
  return (
    <div className="page-wrap">
      <div className="container-custom">
        <header className="mb-10 md:mb-12">
          <h1 className="page-title">
            <span className="page-title-accent">{title}</span>
          </h1>
          {subtitle && <p className="page-subtitle mt-6">{subtitle}</p>}
        </header>
        {children}
      </div>
    </div>
  );
}

interface SectionShellProps {
  id?: string;
  label: string;
  title: string;
  description?: string;
  children: ReactNode;
}

export function SectionShell({ id, label, title, description, children }: SectionShellProps) {
  return (
    <section id={id} className="section-block">
      <div className="mb-8">
        <p className="section-label">{label}</p>
        <h2 className="section-title">
          <span className="page-title-accent">{title}</span>
        </h2>
        {description && (
          <p className="mt-4 text-sm text-slate-400 max-w-xl">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}

interface QuickLinkCardProps {
  to: string;
  label: string;
  description: string;
}

export function QuickLinkCard({ to, label, description }: QuickLinkCardProps) {
  return (
    <Link to={to} className="card-hover group flex flex-col gap-2 p-5">
      <span className="text-base font-semibold text-white group-hover:text-yellow-400 transition-colors">
        {label}
      </span>
      <span className="text-sm text-slate-500">{description}</span>
    </Link>
  );
}
