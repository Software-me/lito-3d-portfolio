import { useEffect, useState } from "react";
import { AboutBento } from "./components/AboutBento";
import LandingCraft from "./components/LandingCraft";
import SiteNav from "./components/SiteNav";
import { WorkBento } from "./components/WorkBento";
import Hero from "./sections/Hero";

/** Contact mobile framing only. Desktop keeps the existing right-bottom anchor. */
function useContactMobileFrame() {
  const [mobile, setMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth <= 768,
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const sync = () => setMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return mobile;
}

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
      <div className="relative z-30 flex flex-col items-start gap-4 text-indigo-100/90">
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
          rel="noopener noreferrer"
        >
          Connect with Lito on LinkedIn
        </a>
      </div>
      <LandingCraft />
    </PageWrapper>
  );
}

export default function App() {
  const base = import.meta.env.BASE_URL;
  const page = document.body.dataset.page ?? "home";
  const contactMobile = useContactMobileFrame();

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
  /** Custom cosmic art: About + Work share one background; Contact uses the landing-pad scene. */
  const aboutWorkBg = `linear-gradient(rgba(5, 8, 20, 0.36), rgba(5, 8, 20, 0.46)), url("${base}backgrounds/about-work-bg.png")`;
  const pageBackgrounds = {
    about: aboutWorkBg,
    work: aboutWorkBg,
    projects: aboutWorkBg,
    /** No veil: the coral landing pad (bottom-right) must stay clearly visible */
    contact: `url("${base}backgrounds/contact-landing-bg.png")`,
  };
  const pageBackgroundPosition = {
    about: "center bottom",
    work: "center bottom",
    projects: "center bottom",
    /** Anchor bottom-right so the glowing landing pad is always in frame */
    contact: "right bottom",
  };
  /** Home: solid shell only — the hero section paints its own hero-bg.png. */
  const shellStyle =
    page === "home"
      ? { backgroundColor: "#12182f" }
      : {
          backgroundColor: "#0a0d1c",
          backgroundImage: pageBackgrounds[page] ?? pageBackgrounds.about,
          backgroundSize: page === "contact" && contactMobile ? "auto 118%" : "cover",
          backgroundPosition:
            page === "contact" && contactMobile
              ? "90% 128%"
              : (pageBackgroundPosition[page] ?? "center bottom"),
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        };

  return (
    <div
      className="flex min-h-dvh w-full max-w-[100vw] flex-col overflow-x-clip antialiased"
      style={shellStyle}
    >
      {page !== "home" ? (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07070c]/85 backdrop-blur-md">
          <SiteNav base={base} navItems={navItems} page={page} />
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

      <footer
        className={`mt-auto border-t border-white/10 px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-center text-xs ${
          page === "home"
            ? "text-indigo-300/50"
            : "bg-[#07070c]/60 text-indigo-200/80 backdrop-blur-sm"
        }`}
      >
        <p>© 2026 LILsoft Engineering · Custom Software &amp; AI Solutions · Anaheim, CA</p>
        <p className="mx-auto mt-2 max-w-3xl text-[12px] leading-relaxed text-indigo-200/55">
          3D Models: &quot;Space Shuttle Orbiter&quot; by Zoe XR &amp; &quot;SpaceShip | #1&quot; by
          Danni Bittman (CC-BY via Poly Pizza)
        </p>
      </footer>
    </div>
  );
}
