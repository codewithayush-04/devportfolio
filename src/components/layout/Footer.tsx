import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";
import { SiLeetcode, SiHackerrank } from "react-icons/si";
import { siteConfig, navLinks } from "../../config/site";

const socialIcons = [
  { icon: FaGithub, href: siteConfig.social.github, label: "GitHub" },
  { icon: FaLinkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: FaEnvelope, href: siteConfig.social.email, label: "Email" },
  { icon: SiLeetcode, href: siteConfig.social.leetcode, label: "LeetCode" },
  { icon: SiHackerrank, href: siteConfig.social.hackerrank, label: "HackerRank" },
  { icon: FaTwitter, href: siteConfig.social.twitter, label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="container-custom py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display font-semibold text-slate-900 dark:text-white">Ayush Gupta</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Frontend Developer · React · Problem Solver
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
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
                className="rounded-lg p-2 text-slate-500 hover:bg-white hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400 dark:text-slate-500">
          © 2026 Ayush Gupta. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
