import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * coding-pov.png with pointer parallax, slow Ken Burns pulse, and shine on hover.
 */
export function CodingPovLively({ base, className = "" }) {
  const reduceMotion = useReducedMotion();
  const wrapRef = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 320, damping: 36 });
  const smy = useSpring(my, { stiffness: 320, damping: 36 });
  const shiftX = useTransform(smx, [0, 1], ["-2.2%", "2.2%"]);
  const shiftY = useTransform(smy, [0, 1], ["-1.2%", "1.2%"]);

  const onMove = (e) => {
    const el = wrapRef.current;
    if (!el) {
      return;
    }
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group relative overflow-hidden rounded-xl ring-1 ring-cyan-500/25 ${className}`}
    >
      <motion.div
        className="relative h-44 w-full sm:h-52"
        style={{ x: shiftX, y: shiftY }}
      >
        <motion.img
          src={`${base}assets/coding-pov.png`}
          alt=""
          className="coding-pov-breathe h-full w-full object-cover object-center will-change-transform"
          animate={
            reduceMotion
              ? { scale: 1 }
              : {
                  scale: [1, 1.045, 1.02],
                }
          }
          transition={{
            duration: 12,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
            repeatType: "reverse",
          }}
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 mix-blend-screen opacity-0 transition-opacity duration-500 group-hover:opacity-90">
        <div className="coding-pov-shimmer-layer absolute inset-[-35%]" aria-hidden />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0d1c]/90 via-[#0a0d1c]/12 to-transparent"
        aria-hidden
      />
      <div
        className="coding-pov-shine pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-cyan-400/25 blur-3xl"
        animate={{ opacity: [0.4, 0.72, 0.4], scale: [1, 1.12, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden
      />
    </div>
  );
}
