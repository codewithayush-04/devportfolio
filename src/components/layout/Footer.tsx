import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { siteConfig, navLinks } from "../../config/site";

const socialIcons = [
  { icon: FaGithub, href: siteConfig.social.github, label: "GitHub" },
  { icon: FaLinkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: FaEnvelope, href: siteConfig.social.email, label: "Email" },
  { icon: SiLeetcode, href: siteConfig.social.leetcode, label: "LeetCode" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#1e1e2e] bg-[#0a0a0f]">
      <div className="container-custom py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display font-semibold text-white">Ayush Gupta</p>
            <p className="mt-1 text-sm text-slate-500">
              Frontend Developer · React · Problem Solver
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm text-slate-500 hover:text-yellow-400 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex gap-3">
            {socialIcons.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-lg p-2 text-slate-500 hover:text-yellow-400 transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-600">
          © 2026 Ayush Gupta. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
