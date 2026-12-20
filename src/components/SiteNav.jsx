import { useState } from "react";
import LitoBrandWithHint, {
  isNavItemActive,
  NAV_ACTIVE_LINK,
  NAV_ORANGE_LINK,
  START_PROJECT_CTA,
} from "./LitoBrandWithHint";

export default function SiteNav({ base, navItems, page, variant = "bar" }) {
  const [open, setOpen] = useState(false);
  const hero = variant === "hero";

  return (
    <nav
      className={
        hero
          ? "pointer-events-auto relative z-20 border-b border-white/15 pb-3 sm:pb-5"
          : "mx-auto flex max-w-5xl flex-col px-4 py-3 sm:px-6 sm:py-4"
      }
    >
      <div className="flex items-center justify-between gap-3">
        <LitoBrandWithHint
          base={base}
          brandClassName="bg-transparent text-sm sm:text-base md:text-lg"
          mode={page === "home" ? "hint" : "back"}
        />
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6 text-sm font-semibold">
            {navItems.map((item) => {
              const active = isNavItemActive(page, item.label);
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={active ? NAV_ACTIVE_LINK : NAV_ORANGE_LINK}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a href={`${base}contact.html`} className={START_PROJECT_CTA}>
            Start a Project
          </a>
        </div>
        <button
          type="button"
          className="inline-flex items-center rounded-full border border-white/20 bg-transparent px-3 py-1.5 text-xs font-semibold text-white md:hidden"
          aria-expanded={open}
          aria-controls="site-nav-panel"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div id="site-nav-panel" className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3 md:hidden">
          <ul className="flex flex-col gap-2 text-sm font-semibold">
            {navItems.map((item) => {
              const active = isNavItemActive(page, item.label);
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`${active ? NAV_ACTIVE_LINK : NAV_ORANGE_LINK} block w-full !py-3.5`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={`${base}contact.html`}
            className={`${START_PROJECT_CTA} flex w-full items-center justify-center py-3.5`}
          >
            Start a Project
          </a>
        </div>
      ) : null}
    </nav>
  );
}
