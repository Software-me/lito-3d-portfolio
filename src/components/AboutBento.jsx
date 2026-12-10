import { motion } from "motion/react";
import { useRef } from "react";

import CopyEmailButton from "./CopyEmailButton";
import Card from "./Card";
import { CodingPovLively } from "./CodingPovLively";
import { Frameworks } from "./Frameworks";
import { Globe } from "./globe";
import { HiImLitoHover } from "./HiImLitoHover";

const PRINCIPLES = [
  "Custom Web Apps",
  "Booking Engines",
  "AI Automation",
  "Stripe Payments",
  "Cloud Hosting",
  "API Integrations",
];

function PrinciplesCard({ containerRef }) {
  const positions = [
    { top: "6%", left: "3%", rotate: "-3deg" },
    { top: "5%", right: "6%", rotate: "4deg" },
    { top: "32%", left: "10%", rotate: "-2deg" },
    { top: "30%", right: "14%", rotate: "3deg" },
    { top: "58%", left: "18%", rotate: "-4deg" },
    { top: "56%", right: "8%", rotate: "2deg" },
  ];

  return (
    <div
      ref={containerRef}
      className="relative min-h-[200px] overflow-hidden rounded-2xl bg-gradient-to-br from-storm/95 to-indigo/95 p-5 ring-1 ring-white/10 sm:min-h-[220px]"
    >
      <p
        className="pointer-events-none absolute -right-2 bottom-0 select-none text-[clamp(3rem,12vw,5.5rem)] font-black leading-none tracking-tighter text-white/[0.06]"
        aria-hidden
      >
        IS CRAFT
      </p>
      <div className="relative z-10 flex h-full min-h-[180px] items-center justify-center sm:min-h-[200px]">
        {PRINCIPLES.map((text, i) => {
          const pos = positions[i] ?? positions[positions.length - 1];
          return (
            <Card
              key={text}
              text={text}
              containerRef={containerRef}
              style={{
                top: pos.top,
                left: pos.left,
                right: pos.right,
                transform: `rotate(${pos.rotate})`,
              }}
            />
          );
        })}
      </div>
      <div className="pointer-events-none absolute bottom-3 right-4 z-20 flex gap-2 opacity-90">
        <img
          src={`${import.meta.env.BASE_URL}assets/logos/dotnet.svg`}
          alt=""
          className="h-8 w-8 rounded-md bg-white/5 p-1"
        />
        <img
          src={`${import.meta.env.BASE_URL}assets/logos/csharp.svg`}
          alt=""
          className="h-8 w-8 rounded-md bg-white/5 p-1"
        />
        <img
          src={`${import.meta.env.BASE_URL}assets/logos/blazor.svg`}
          alt=""
          className="h-8 w-8 rounded-md bg-white/5 p-1"
        />
      </div>
    </div>
  );
}

function BioCard({ base }) {
  return (
    <motion.article
      className="relative flex min-h-[380px] flex-col overflow-hidden rounded-2xl bg-gradient-to-b from-storm to-indigo p-6 ring-1 ring-white/10 lg:min-h-0"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="relative mb-4 flex-shrink-0">
        <CodingPovLively base={base} />
      </div>
      <h3 className="text-lg font-bold text-white sm:text-xl">
        <HiImLitoHover />
      </h3>
      <p className="mt-3 text-pretty text-sm leading-relaxed text-indigo-100/80">
        I&apos;m Lito, Founder &amp; Principal Software Engineer at LILsoft Engineering. Backed by a
        Bachelor&apos;s degree in Software Development, I architect and build secure, high-performance
        web applications, custom booking portals, and AI-powered business tools that help companies
        streamline operations and scale.
      </p>
    </motion.article>
  );
}

function TimezoneCard() {
  return (
    <motion.article
      className="flex flex-col gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-storm/95 to-indigo/95 p-5 ring-1 ring-white/10 sm:flex-row sm:items-center sm:justify-between"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.05 }}
    >
      <div className="min-w-0 flex-1">
        <h3 className="text-base font-semibold text-white">Time Zone</h3>
        <p className="mt-2 text-sm leading-relaxed text-indigo-100/75">
          Based in Anaheim, California (PST) — partnering with local Orange County businesses and
          remote clients across the US.
        </p>
      </div>
      <div className="relative mx-auto w-[min(100%,280px)] shrink-0 sm:mx-0 sm:w-[260px]">
        <Globe className="mx-auto max-w-[min(100%,280px)]" />
      </div>
    </motion.article>
  );
}

function TechStackCard({ base }) {
  return (
    <motion.article
      className="overflow-hidden rounded-2xl bg-gradient-to-b from-storm to-indigo p-5 ring-1 ring-white/10"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.1 }}
    >
      <h3 className="text-base font-semibold text-white">Tech Stack</h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-indigo-100/75">
        I work with a range of languages, frameworks, and tools to build robust, scalable
        applications.
      </p>
      <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-shrink-0 flex-wrap items-center justify-center gap-4 lg:justify-start">
          <img
            src={`${base}assets/logos/csharp.svg`}
            alt="C#"
            className="h-14 w-14 rounded-lg bg-white/5 p-2 ring-1 ring-white/10"
          />
          <img
            src={`${base}assets/logos/css3.svg`}
            alt="CSS3"
            className="h-14 w-14 rounded-lg bg-white/5 p-2 ring-1 ring-white/10"
          />
          <img
            src={`${base}assets/logos/dotnet.svg`}
            alt=".NET"
            className="h-14 w-14 rounded-lg bg-white/5 p-2 ring-1 ring-white/10"
          />
        </div>
        <div className="min-h-[13rem] min-w-0 flex-1 lg:max-w-[min(100%,420px)]">
          <Frameworks base={base} variant="about" />
        </div>
      </div>
    </motion.article>
  );
}

export function AboutBento({ base }) {
  const principlesContainerRef = useRef(null);

  return (
    <section className="pt-2">
      <h2 className="mb-6 text-3xl font-bold tracking-tight text-white md:text-4xl">About Me</h2>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        <div className="lg:col-span-5 lg:row-span-2">
          <BioCard base={base} />
        </div>

        <div className="lg:col-span-7">
          <PrinciplesCard containerRef={principlesContainerRef} />
        </div>

        <div className="lg:col-span-7">
          <TimezoneCard />
        </div>

        <motion.div
          className="rounded-2xl bg-gradient-to-br from-royal to-lavender p-6 ring-1 ring-white/15 lg:col-span-5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
        >
          <p className="text-balance text-lg font-semibold leading-snug text-white">
            Do you want to start a project together?
          </p>
          <div className="mt-5 flex justify-center sm:justify-start">
            <CopyEmailButton base={base} buttonClassName="bg-black/85 text-white ring-1 ring-white/10 hover:bg-black" />
          </div>
        </motion.div>

        <div className="lg:col-span-7">
          <TechStackCard base={base} />
        </div>
      </div>
    </section>
  );
}
