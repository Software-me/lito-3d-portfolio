import { OrbitingCircles } from "./OrbitingCircles";

const SKILLS_OUTER = [
  "react",
  "javascript",
  "vitejs",
  "csharp",
  "dotnet",
  "tailwindcss",
  "git",
  "wordpress",
];

const SKILLS_INNER = [
  "html5",
  "css3",
  "blazor",
  "dotnetcore",
  "sqlite",
  "microsoft",
];

function Icon({ base, skill }) {
  return (
    <img
      src={`${base}assets/logos/${skill}.svg`}
      alt=""
      className="size-full rounded-sm object-contain p-0.5 duration-200 hover:scale-110"
    />
  );
}

export function Frameworks({ base = import.meta.env.BASE_URL, variant = "default" }) {
  const isAbout = variant === "about";
  const outerRadius = isAbout ? 88 : 160;
  const innerRadius = isAbout ? 52 : 100;
  const outerIcon = isAbout ? 28 : 40;
  const innerIcon = isAbout ? 20 : 25;
  const outerDuration = isAbout ? 32 : 50;
  const innerDuration = isAbout ? 24 : 50;
  const heightClass = isAbout ? "h-[12rem] sm:h-[13rem]" : "h-[15rem]";

  const innerSkills = [...SKILLS_INNER].reverse();

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center ${heightClass}`}
    >
      <OrbitingCircles iconSize={outerIcon} radius={outerRadius} duration={outerDuration} speed={1}>
        {SKILLS_OUTER.map((skill) => (
          <Icon key={skill} base={base} skill={skill} />
        ))}
      </OrbitingCircles>
      <OrbitingCircles
        iconSize={innerIcon}
        radius={innerRadius}
        reverse
        speed={2}
        duration={innerDuration}
      >
        {innerSkills.map((skill) => (
          <Icon key={`inner-${skill}`} base={base} skill={skill} />
        ))}
      </OrbitingCircles>
    </div>
  );
}
