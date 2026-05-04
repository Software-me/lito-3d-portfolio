import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";

const POINTER_OFFSET = { x: 18, y: 18 };
/** Preview box (used for viewport clamping) */
const PREVIEW = { w: 280, h: 158 };

const PROJECTS = [
  {
    title: "E-commerce Platform",
    stack: "C# .Net Ef Core TailwindCSS",
    preview: "projects/accessories.jpg",
  },
  {
    title: "Authentication & Authorization System",
    stack: "Auth0 React SQLite TailwindCSS",
    preview: "projects/auth-system.jpg",
  },
  {
    title: "Blazor Web App",
    stack: "Blazor .NET Core SQLite TailwindCSS",
    preview: "projects/blazor-app.jpg",
  },
  {
    title: "Autonomous Self Driving Car (Driver View)",
    stack: "JavaScript HTML5 CSS3 WebGL",
    preview: "projects/autonomous-self-driving-car-driver-view.png",
    codeInfo:
      "Code files used: index.html, style.css, script.js, car.js, sensor.js, controls.js, road.js.",
  },
  {
    title: "WordPress Custom Theme",
    stack: "WordPress HTML5 CSS3 Vite.js",
    preview: "projects/wordpress-theme.jpg",
  },
  {
    title: "Online Learning Platform",
    stack: "Blazor Azure Stripe TailwindCSS",
    preview: "projects/elearning.jpg",
  },
];

function clampPreviewPosition(clientX, clientY) {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  let x = clientX + POINTER_OFFSET.x;
  let y = clientY + POINTER_OFFSET.y;
  x = Math.min(x, vw - PREVIEW.w - 12);
  y = Math.min(y, vh - PREVIEW.h - 12);
  x = Math.max(12, x);
  y = Math.max(12, y);
  return { x, y };
}

/**
 * Work page: list layout + floating preview that follows the pointer on row hover.
 */
export function WorkBento({ base }) {
  const [activeSrc, setActiveSrc] = useState(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const setFromEvent = useCallback((e) => {
    setPos(clampPreviewPosition(e.clientX, e.clientY));
  }, []);

  const onRowEnter = useCallback(
    (previewPath) => (e) => {
      setActiveSrc(`${base}assets/${previewPath}`);
      setFromEvent(e);
    },
    [base, setFromEvent]
  );

  const onRowLeave = useCallback(() => {
    setActiveSrc(null);
  }, []);

  return (
    <section className="relative pt-2" aria-labelledby="work-selected-heading">
      <h2
        id="work-selected-heading"
        className="mb-10 text-3xl font-bold tracking-tight text-white sm:mb-12 sm:text-4xl md:text-[2.5rem]"
      >
        My Selected Projects
      </h2>

      <ul className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
        {PROJECTS.map((project) => (
          <li key={project.title}>
            <div
              className="flex cursor-default flex-col gap-6 py-9 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:py-11 lg:py-12"
              onMouseEnter={onRowEnter(project.preview)}
              onMouseMove={setFromEvent}
              onMouseLeave={onRowLeave}
            >
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-bold leading-snug text-white sm:text-xl md:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed tracking-wide text-orange-300/85 sm:text-[0.9375rem]">
                  {project.stack}
                </p>
                {project.codeInfo ? (
                  <p className="mt-2 max-w-2xl text-xs leading-relaxed text-indigo-200/70 sm:text-sm">
                    {project.codeInfo}
                  </p>
                ) : null}
              </div>
              <a
                href={`${base}contact.html`}
                className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-white transition hover:text-orange-300/95 sm:pt-1 sm:text-base"
              >
                Read More
                <span
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden
                >
                  →
                </span>
              </a>
            </div>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {activeSrc ? (
          <motion.div
            key={activeSrc}
            role="presentation"
            className="pointer-events-none fixed z-[200] w-[280px] overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.55)] ring-1 ring-white/15"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            style={{ left: pos.x, top: pos.y }}
          >
            <img
              src={activeSrc}
              alt=""
              className="aspect-video h-auto w-full object-cover object-center"
              draggable={false}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
