import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

/** Shared orange nav chrome: base color + lively glowing hover */
export const NAV_ORANGE_LINK =
  "text-orange-500 transition duration-300 ease-out hover:text-orange-200 hover:[text-shadow:0_0_12px_rgba(253,186,116,0.95),0_0_22px_rgba(249,115,22,0.55),0_0_34px_rgba(234,88,12,0.35)]";

/** Active page link: coral accent + glowing underline */
export const NAV_ACTIVE_LINK =
  "font-bold text-[#FF8C42] border-b-2 border-solid border-[#FF8C42] pb-0.5 shadow-[0_2px_10px_rgba(255,140,66,0.45)] transition duration-300 ease-out";

export const START_PROJECT_CTA =
  "rounded-full border border-[#FF8C42]/70 bg-[#FF8C42] px-4 py-2 text-sm font-bold text-[#0b1020] shadow-[0_0_16px_rgba(255,140,66,0.35)] transition duration-300 hover:bg-[#ff9a5a] hover:shadow-[0_0_24px_rgba(255,140,66,0.55)]";

const BRAND_EXTRA = "tracking-tight drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]";

const HOME_HINT = "Mission Control: Drag to rotate the 3D Spacecraft in flight!";
const SUBPAGE_HINT = "Mission Control: Drag to rotate the 3D Spacecraft in flight!";

export function isNavItemActive(page, label) {
  const map = {
    home: "Home",
    about: "About",
    work: "Work",
    projects: "Work",
    contact: "Contact",
  };
  return map[page] === label;
}

export default function LitoBrandWithHint({
  base,
  className = "",
  brandClassName = "text-base sm:text-lg",
  mode = "hint",
}) {
  const showHint = mode === "hint" || mode === "home" || mode === "mesmer" || mode === "back";
  const hintText = mode === "hint" || mode === "home" ? HOME_HINT : SUBPAGE_HINT;
  const [open, setOpen] = useState(false);
  const linkRef = useRef(null);
  const hintId = useId();

  useEffect(() => {
    if (!showHint || !open) {
      return;
    }
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, showHint]);

  return (
    <span
      className={`relative inline-block ${className}`}
      onMouseEnter={() => showHint && setOpen(true)}
      onMouseLeave={() => {
        if (!showHint) {
          return;
        }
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
        className={`shrink-0 bg-transparent shadow-none ${BRAND_EXTRA} ${brandClassName} inline-flex flex-wrap items-baseline gap-x-1.5 transition duration-300 hover:-translate-y-[1px]`}
        aria-describedby={showHint && open ? hintId : undefined}
        onFocus={() => showHint && setOpen(true)}
        onBlur={() => showHint && setOpen(false)}
      >
        <span className="font-bold text-white">LILsoft</span>
        <span className="font-semibold text-[#FF8C42]">Engineering</span>
      </a>
      <AnimatePresence mode="wait">
        {showHint && open ? (
          <motion.div
            key="lilsoft-hint-popover"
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
            <div className="rounded-xl border border-[#FF8C42]/70 bg-[#0c101c]/95 px-3.5 py-2.5 text-left text-[0.75rem] font-semibold leading-snug text-orange-100 shadow-[0_10px_36px_rgba(0,0,0,0.5),0_0_28px_rgba(255,140,66,0.28)] backdrop-blur-md">
              <span className="lito-hint-float-inner block animate-[hintFloat_4s_ease-in-out_infinite]">
                {hintText}
              </span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
