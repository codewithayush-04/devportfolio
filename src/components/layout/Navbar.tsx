import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { navLinks, siteConfig } from "../../config/site";
import { cn } from "../../utils/helpers";

const pillNavLinks = navLinks.filter((link) => link.path !== "/contact");

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md">
      <nav className="container-custom flex h-16 items-center justify-between md:h-20" aria-label="Main navigation">
        <Link
          to="/"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-sm font-semibold text-white transition-colors hover:border-white/40"
          onClick={() => setMobileOpen(false)}
          aria-label={siteConfig.name}
        >
          AG
        </Link>

        <div className="absolute left-1/2 hidden -translate-x-1/2 md:flex">
          <div className="flex items-center gap-1 rounded-full border border-white/15 px-2 py-1.5">
            {pillNavLinks.map((link) => {
              const isActive = location.pathname === link.path;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                    isActive ? "text-white" : "text-white/60 hover:text-white"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 h-px w-5 -translate-x-1/2 bg-white" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn-outline hidden sm:inline-flex">
            Let&apos;s Talk
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-white/70 hover:text-white md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <HiX className="h-6 w-6" /> : <HiMenuAlt3 className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-black px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  location.pathname === link.path
                    ? "text-white underline underline-offset-4"
                    : "text-white/60 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
