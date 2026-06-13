import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";
import { SiLeetcode, SiHackerrank } from "react-icons/si";
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiNodedotjs,
} from "react-icons/si";
import { FaCode } from "react-icons/fa6";
import Button from "../ui/Button";
import { siteConfig } from "../../config/site";
import { scrollToSection } from "../../utils/helpers";

const typingRoles = [
  "C Developer",
  "C++ Developer",
  "React Developer",
  "Web Developer",
  "Software Developer",
  "Problem Solver",
];

const socialLinks = [
  { icon: FaGithub, href: siteConfig.social.github, label: "GitHub" },
  { icon: FaLinkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: FaEnvelope, href: siteConfig.social.email, label: "Email" },
  { icon: SiLeetcode, href: siteConfig.social.leetcode, label: "LeetCode" },
  { icon: SiHackerrank, href: siteConfig.social.hackerrank, label: "HackerRank" },
  { icon: FaTwitter, href: siteConfig.social.twitter, label: "Twitter" },
];

const floatingIcons = [
  { Icon: SiReact, color: "#61DAFB", delay: 0 },
  { Icon: SiJavascript, color: "#F7DF1E", delay: 0.5 },
  { Icon: SiHtml5, color: "#E34F26", delay: 1 },
  { Icon: SiCss, color: "#1572B6", delay: 1.5 },
  { Icon: SiNodedotjs, color: "#339933", delay: 2 },
  { Icon: FaCode, color: "#2563EB", delay: 2.5 },
];

function TypingAnimation() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = typingRoles[index];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(current.substring(0, text.length + 1));
          if (text === current) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setText(current.substring(0, text.length - 1));
          if (text === "") {
            setIsDeleting(false);
            setIndex((prev) => (prev + 1) % typingRoles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [text, isDeleting, index]);

  return (
    <span className="text-accent font-semibold">
      {text}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="inline-block ml-1 w-0.5 h-6 bg-accent align-middle"
      />
    </span>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center section-padding pt-28">
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1 flex justify-center"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 gradient-border rounded-3xl">
                <div className="w-full h-full rounded-3xl overflow-hidden glass-light">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                    alt="Ayush Gupta - Developer"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
              </div>

              {floatingIcons.map(({ Icon, color, delay }, i) => {
                const angle = (i / floatingIcons.length) * 2 * Math.PI;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + delay * 0.2 }}
                    className="absolute p-3 rounded-xl glass-light shadow-lg"
                    style={{
                      top: `${50 + Math.sin(angle) * 45}%`,
                      left: `${50 + Math.cos(angle) * 45}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay }}
                    >
                      <Icon style={{ color }} className="w-6 h-6 md:w-8 md:h-8" />
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 text-center lg:text-left"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-accent font-semibold mb-2 tracking-wide"
            >
              Welcome to my portfolio
            </motion.p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 leading-tight">
              Hi, I&apos;m <span className="gradient-text">Ayush Gupta</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-2">
              Frontend Developer | React Developer | C++ Programmer | Problem Solver
            </p>

            <p className="text-lg mb-6 h-8">
              <TypingAnimation />
            </p>

            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              I build modern, responsive, and user-friendly web applications while
              continuously improving my software development and problem-solving skills.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
              <Button onClick={() => scrollToSection("projects")}>
                View Projects <FaArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" href={siteConfig.resumeUrl} download>
                Download Resume
              </Button>
              <Button variant="secondary" onClick={() => scrollToSection("contact")}>
                Hire Me
              </Button>
            </div>

            <div className="flex gap-4 justify-center lg:justify-start">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-3 rounded-xl glass-light hover:bg-primary/10 dark:hover:bg-accent/10 transition-colors"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
