import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

/** Shared orange nav chrome: base color + lively glowing hover */
export const NAV_ORANGE_LINK =
  "text-orange-500 transition duration-300 ease-out hover:text-orange-200 hover:[text-shadow:0_0_12px_rgba(253,186,116,0.95),0_0_22px_rgba(249,115,22,0.55),0_0_34px_rgba(234,88,12,0.35)]";

const BRAND_EXTRA =
  "font-bold tracking-tight drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]";

const HINT_TEXT =
  "Please help the falling astronaut by rotating his body to see if he has any damages!";

export default function LitoBrandWithHint({
  base,
  className = "",
  brandClassName = "text-base sm:text-lg",
}) {
  const [open, setOpen] = useState(false);
  const linkRef = useRef(null);
  const hintId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <span
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        requestAnimationFrame(() => {
          const el = linkRef.current;
          if (!el?.matches(":focus")) {
            setOpen(false);
          }
        });
      }}
    >
      <a
        ref={linkRef}
        href={`${base}index.html`}
        className={`shrink-0 ${BRAND_EXTRA} ${NAV_ORANGE_LINK} ${brandClassName}`}
        aria-describedby={open ? hintId : undefined}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        Lito
      </a>
      <AnimatePresence mode="wait">
        {open ? (
          <motion.div
            key="lito-hint-popover"
            id={hintId}
            role="tooltip"
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { type: "spring", stiffness: 440, damping: 26 },
            }}
            exit={{ opacity: 0, y: 6, scale: 0.97, transition: { duration: 0.18 } }}
            className="pointer-events-auto absolute left-0 top-full z-[60] max-w-[min(100vw-2rem,22rem)] pt-2"
          >
            <div className="rounded-xl border border-orange-400/50 bg-[#140905]/95 px-3.5 py-2.5 text-left text-[0.75rem] font-semibold leading-snug text-orange-100 shadow-[0_10px_36px_rgba(0,0,0,0.5),0_0_28px_rgba(251,146,60,0.35)] backdrop-blur-md">
              <span className="lito-hint-float-inner block animate-[hintFloat_4s_ease-in-out_infinite]">
                {HINT_TEXT}
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
