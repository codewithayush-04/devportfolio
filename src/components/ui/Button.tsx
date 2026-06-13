import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "../../utils/helpers";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  download?: boolean;
}

const variants = {
  primary:
    "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25 hover:shadow-primary/40",
  secondary:
    "bg-gradient-to-r from-accent to-secondary text-white shadow-lg shadow-accent/25 hover:shadow-accent/40",
  outline:
    "border-2 border-primary/50 text-primary dark:text-accent hover:bg-primary/10 dark:hover:bg-accent/10",
  ghost: "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  download,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 cursor-pointer",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        target={download ? undefined : href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={classes}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button className={classes} whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }} {...props}>
      {children}
    </motion.button>
  );
}
