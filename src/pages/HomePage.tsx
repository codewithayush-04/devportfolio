import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from "react-icons/fa";
import { SiLeetcode, SiHackerrank } from "react-icons/si";
import { homeSections, siteConfig } from "../config/site";
import { QuickLinkCard } from "../components/layout/PageLayout";

const socialLinks = [
  { icon: FaGithub, href: siteConfig.social.github, label: "GitHub" },
  { icon: FaLinkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: FaEnvelope, href: siteConfig.social.email, label: "Email" },
  { icon: SiLeetcode, href: siteConfig.social.leetcode, label: "LeetCode" },
  { icon: SiHackerrank, href: siteConfig.social.hackerrank, label: "HackerRank" },
];

export default function HomePage() {
  return (
    <div className="page-wrap">
      <div className="container-custom">
        <section className="grid items-center gap-10 py-8 md:grid-cols-2 md:py-12">
          <div>
            <p className="section-label">Portfolio</p>
            <h1 className="page-title mt-1">
              <span className="page-title-accent">Hi, I&apos;m Ayush Gupta</span>
            </h1>
            <p className="page-subtitle mt-6">
              Frontend Developer · React · C++ · Building clean, responsive web apps
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
              I build modern, user-friendly applications and keep improving my software
              development and problem-solving skills.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects" className="btn-primary">
                View Projects <FaArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a href={siteConfig.resumeUrl} download className="btn-secondary">
                Download Resume
              </a>
              <Link to="/contact" className="btn-secondary">
                Contact Me
              </Link>
            </div>

            <div className="mt-8 flex gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-lg border border-[#2a2a3a] p-2.5 text-slate-500 transition-colors hover:border-yellow-400/40 hover:text-yellow-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-yellow-400/20 to-transparent blur-sm" />
              <img
                src={siteConfig.profileImage}
                alt="Ayush Gupta"
                className="relative h-64 w-64 rounded-2xl border border-[#2a2a3a] object-cover object-top md:h-80 md:w-80"
              />
            </div>
          </div>
        </section>

        <section className="section-block">
          <p className="section-label">Explore</p>
          <h2 className="section-title mb-6">
            <span className="page-title-accent">Jump to a section</span>
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {homeSections.map((section) => (
              <QuickLinkCard
                key={section.path}
                to={section.path}
                label={section.label}
                description={section.description}
              />
            ))}
          </div>
        </section>

        <section className="section-block">
          <div className="card grid gap-6 sm:grid-cols-3 text-center sm:text-left">
            <div>
              <p className="text-2xl font-bold text-yellow-400">3</p>
              <p className="text-sm text-slate-500">Client Projects</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-yellow-400">4</p>
              <p className="text-sm text-slate-500">Internship Tasks</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-yellow-400">4 wks</p>
              <p className="text-sm text-slate-500">KodBud Internship</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
