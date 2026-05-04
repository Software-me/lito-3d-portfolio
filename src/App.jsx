import LitoBrandWithHint, { NAV_ORANGE_LINK } from "./components/LitoBrandWithHint";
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
        I am always open to connecting with professionals, recruiters, and fellow developers. Whether
        it is an opportunity, collaboration, or a conversation about technology, I welcome the chance
        to connect.
      </p>
      <p className="mb-6 max-w-4xl text-indigo-200/75">
        Feel free to reach out via email or LinkedIn.
      </p>
      <div className="flex flex-col gap-2 text-indigo-100/90">
        <a className="hover:text-cyan-300" href="mailto:leclevia@my365.bellevue.edu">
          Email: leclevia@my365.bellevue.edu
        </a>
        <a
          className="hover:text-cyan-300"
          href="https://www.linkedin.com/in/loreto-eclevia-3422872b"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn: https://www.linkedin.com/in/loreto-eclevia-3422872b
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
    { label: "Work", href: `${base}projects.html` },
    { label: "Contact", href: `${base}contact.html` },
  ];

  const pageContent = {
    home: <Hero base={base} navItems={navItems} />,
    about: <AboutBento base={base} />,
    projects: <WorkBento base={base} />,
    contact: <ContactPage />,
  };

  const current = pageContent[page] ?? pageContent.home;
  const pageBackgrounds = {
    about: `linear-gradient(rgba(5, 8, 20, 0.7), rgba(5, 8, 20, 0.74)), url("${base}backgrounds/about-bg.jpg")`,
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
            <LitoBrandWithHint base={base} brandClassName="text-lg" />
            <ul className="flex flex-wrap items-center gap-6 text-sm font-semibold">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={NAV_ORANGE_LINK}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`${base}contact.html`}
              className="rounded-full border border-orange-500/55 bg-orange-950/35 px-4 py-2 text-sm font-bold text-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.2)] transition duration-300 hover:border-orange-400 hover:bg-orange-900/45 hover:text-orange-100 hover:shadow-[0_0_22px_rgba(251,146,60,0.5)]"
            >
              Contact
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
        Lito Eclevia · Portfolio scaffold
      </footer>
    </div>
  );
}
