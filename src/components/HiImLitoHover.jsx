import { motion } from "motion/react";

/**
 * Interactive hover on “Hi, I’m Lito” only — no tooltip copy (astronaut hint lives on nav “Lito” only).
 */
export function HiImLitoHover() {
  return (
    <motion.span
      className="group relative inline-block cursor-default"
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 420, damping: 26 }}
    >
      <span className="relative z-10 font-bold text-white transition duration-300 group-hover:text-cyan-100 group-hover:drop-shadow-[0_0_20px_rgba(34,211,238,0.45)]">
        Hi, I&apos;m Lito
      </span>
      <span
        className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.6)] transition duration-300 ease-out group-hover:scale-x-100"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute -inset-2 -z-10 rounded-lg bg-cyan-400/0 opacity-0 blur-md transition duration-300 group-hover:bg-cyan-500/20 group-hover:opacity-100"
        aria-hidden
      />
    </motion.span>
  );
}
