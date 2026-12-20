import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

const POINTER_OFFSET = { x: 18, y: 18 };
/** Preview box (used for viewport clamping) */
const PREVIEW = { w: 280, h: 158 };
/** Keep floating preview clear of right-side “Read More →” links */
const RIGHT_SAFE_ZONE = 168;

const PROJECTS = [
  {
    title: "Luxury Resort Reservation Platform",
    stack: "Node.js • Express • PostgreSQL • EJS",
    description: "Live full-stack hospitality reservation platform built for real bookings.",
    features: [
      "Real-Time Overlap Availability Engine",
      "Secure User Authentication",
      "Admin Inventory Dashboard",
      "Interactive Demo Checkout",
    ],
    preview: "projects/luxury-resort-reservation.svg",
    /** Public demo link intentionally withheld for now; CTA routes to Contact. */
    ctaLabel: "Request a Demo",
    featured: true,
  },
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

  // Prefer left-of-cursor when near the right edge so “Read More →” stays clickable/visible
  if (clientX > vw * 0.52 || x + PREVIEW.w > vw - RIGHT_SAFE_ZONE) {
    x = clientX - PREVIEW.w - POINTER_OFFSET.x;
  }

  x = Math.min(x, vw - PREVIEW.w - RIGHT_SAFE_ZONE);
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
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const setFromEvent = useCallback((e) => {
    setPos(clampPreviewPosition(e.clientX, e.clientY));
  }, []);

  const onRowEnter = useCallback(
    (previewPath) => (e) => {
      if (!canHover) {
        return;
      }
      setActiveSrc(`${base}assets/${previewPath}`);
      setFromEvent(e);
    },
    [base, canHover, setFromEvent]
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
        {PROJECTS.map((project) => {
          const moreHref = project.href
            ? project.href
            : `${base}contact.html`;
          return (
            <li key={project.title}>
              <div
                className={`flex cursor-default flex-col gap-4 px-1 py-7 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:px-0 sm:py-11 lg:py-12 ${
                  project.featured ? "bg-[#FF8C42]/[0.04]" : ""
                }`}
                onMouseEnter={onRowEnter(project.preview)}
                onMouseMove={setFromEvent}
                onMouseLeave={onRowLeave}
              >
                <div className="min-w-0 flex-1 pr-2 sm:pr-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold leading-snug text-white sm:text-xl md:text-2xl">
                      {project.title}
                    </h3>
                    {project.featured ? (
                      <span className="rounded-full border border-[#FF8C42]/45 bg-[#FF8C42]/15 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide text-[#FF8C42]">
                        Featured
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed tracking-wide text-orange-300/85 sm:text-[0.9375rem]">
                    {project.stack}
                  </p>
                  {project.description ? (
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-indigo-100/75">
                      {project.description}
                    </p>
                  ) : null}
                  {project.features ? (
                    <ul className="mt-3 flex max-w-2xl flex-wrap gap-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-indigo-100/85"
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {project.codeInfo ? (
                    <p className="mt-2 max-w-2xl text-xs leading-relaxed text-indigo-200/70 sm:text-sm">
                      {project.codeInfo}
                    </p>
                  ) : null}
                  <img
                    src={`${base}assets/${project.preview}`}
                    alt=""
                    className="mt-4 hidden w-full max-w-lg rounded-xl object-cover ring-1 ring-white/10 max-[768px]:block"
                  />
                </div>
                <a
                  href={moreHref}
                  target={project.external ? "_blank" : undefined}
                  rel={project.external ? "noreferrer" : undefined}
                  className="group relative z-[210] inline-flex shrink-0 items-center gap-2 text-sm font-medium text-white transition hover:text-orange-300/95 sm:pt-1 sm:text-base"
                >
                  {project.ctaLabel ?? (project.external ? "Live Demo" : "Read More")}
                  <span
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden
                  >
                    →
                  </span>
                </a>
              </div>
            </li>
          );
        })}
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
