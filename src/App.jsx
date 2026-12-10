import LitoBrandWithHint, {
  isNavItemActive,
  NAV_ACTIVE_LINK,
  NAV_ORANGE_LINK,
  START_PROJECT_CTA,
} from "./components/LitoBrandWithHint";
import { AboutBento } from "./components/AboutBento";
import { WorkBento } from "./components/WorkBento";
import Hero from "./sections/Hero";

function PageWrapper({ title, children }) {
  return (
    <section className="pt-6">
      <h2 className="mb-3 text-2xl font-bold text-white">{title}</h2>
      {children}
    </section>
  );
}

function ContactPage() {
  return (
    <PageWrapper title="Contact">
      <p className="mb-4 max-w-4xl text-indigo-200/75">
        Ready to streamline your operations or launch a custom web application? Let&apos;s discuss
        your project goals, timeline, and how LILsoft Engineering can build a reliable solution
        tailored to your business.
      </p>
      <p className="mb-6 max-w-4xl text-indigo-200/75">
        Feel free to reach out via email or LinkedIn.
      </p>
      <div className="flex flex-col items-start gap-4 text-indigo-100/90">
        <a
          className="font-medium text-[#FF8C42] transition hover:text-orange-200"
          href="mailto:loretoeclevia@gmail.com"
        >
          loretoeclevia@gmail.com
        </a>
        <a
          className="inline-flex items-center rounded-full border border-[#FF8C42]/55 bg-[#FF8C42]/15 px-5 py-2.5 text-sm font-semibold text-[#FF8C42] shadow-[0_0_16px_rgba(255,140,66,0.2)] transition hover:border-[#FF8C42] hover:bg-[#FF8C42]/25 hover:text-orange-100"
          href="https://www.linkedin.com/in/loreto-eclevia-3422872b"
          target="_blank"
          rel="noreferrer"
        >
          Connect with Lito on LinkedIn
        </a>
      </div>
    </PageWrapper>
  );
}

export default function App() {
  const base = import.meta.env.BASE_URL;
  const page = document.body.dataset.page ?? "home";

  const navItems = [
    { label: "Home", href: `${base}index.html` },
    { label: "About", href: `${base}about.html` },
    { label: "Work", href: `${base}work.html` },
    { label: "Contact", href: `${base}contact.html` },
  ];

  const pageContent = {
    home: <Hero base={base} navItems={navItems} page={page} />,
    about: <AboutBento base={base} />,
    work: <WorkBento base={base} />,
    projects: <WorkBento base={base} />,
    contact: <ContactPage />,
  };

  const current = pageContent[page] ?? pageContent.home;
  const pageBackgrounds = {
    about: `linear-gradient(rgba(5, 8, 20, 0.7), rgba(5, 8, 20, 0.74)), url("${base}backgrounds/about-bg.jpg")`,
    work: `linear-gradient(rgba(7, 8, 20, 0.72), rgba(7, 8, 20, 0.76)), url("${base}backgrounds/projects-bg.png")`,
    projects: `linear-gradient(rgba(7, 8, 20, 0.72), rgba(7, 8, 20, 0.76)), url("${base}backgrounds/projects-bg.png")`,
    /** Two steps brighter overlay than prior contact treatment so the photo reads clearer */
    contact: `linear-gradient(rgba(14, 18, 38, 0.48), rgba(12, 14, 32, 0.54)), url("${base}backgrounds/contact-bg.png")`,
  };
  /** Home: solid shell only — two steps brighter than prior #030412 for a lifted, clearer hero. */
  const shellStyle =
    page === "home"
      ? { backgroundColor: "#12182f" }
      : {
          backgroundImage: pageBackgrounds[page] ?? pageBackgrounds.about,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        };

  return (
    <div
      className="flex min-h-dvh w-full max-w-[100vw] flex-col overflow-x-clip antialiased"
      style={shellStyle}
    >
      {page !== "home" ? (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07070c]/85 backdrop-blur-md">
          <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <LitoBrandWithHint base={base} brandClassName="text-lg" mode="back" />
            <ul className="flex flex-wrap items-center gap-6 text-sm font-semibold">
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
          </nav>
        </header>
      ) : null}

      <main
        className={
          page === "home"
            ? "w-full min-w-0 flex-1 px-0 pb-16 pt-0 sm:pb-20"
            : "mx-auto min-w-0 max-w-5xl flex-1 px-4 pb-20 pt-12 sm:px-6"
        }
      >
        {current}
      </main>

      <footer className="mt-auto border-t border-white/10 px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-center text-xs text-indigo-300/50">
        © 2026 LILsoft Engineering · Founded by Lito Eclevia, Principal Software Engineer · Anaheim,
        CA
      </footer>
    </div>
  );
}
