import { Center, Html, useGLTF, useProgress } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Component, Suspense, useEffect, useRef, useState } from "react";
import LitoBrandWithHint, {
  isNavItemActive,
  NAV_ACTIVE_LINK,
  NAV_ORANGE_LINK,
  START_PROJECT_CTA,
} from "../components/LitoBrandWithHint";

const MODEL_URL = `${import.meta.env.BASE_URL}models/tenhun_falling_spaceman_fanart.glb`;

/** Horizontal placement of the astronaut (world X); higher = farther right of hero copy */
const SCENE_SHIFT_X = 0.42;
/** Vertical offset of the astronaut group (higher = closer to Secure line on screen) */
const SCENE_GROUP_Y = 0.14;

/** GLB scale (was 0.88; halved for framing) */
const MODEL_SCALE = 0.44;

/** Mobile/tablet: fill viewport (dvh); desktop: capped height */
const HERO_MIN_H =
  "min-h-screen min-h-[100dvh] md:min-h-[min(88svh,780px)] xl:min-h-[min(92svh,920px)]";

function SpinningShape() {
  const meshRef = useRef(null);

  useFrame((_, delta) => {
    if (!meshRef.current) {
      return;
    }
    meshRef.current.rotation.x += delta * 0.35;
    meshRef.current.rotation.y += delta * 0.55;
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[0.65, 0.22, 180, 24]} />
      <meshStandardMaterial color="#9f4dff" metalness={0.55} roughness={0.25} />
    </mesh>
  );
}

function FallingAstronaut({ children, orbitRef }) {
  const groupRef = useRef(null);
  const fallDoneRef = useRef(false);
  const fallRestYRef = useRef(0);
  /** One-time fall: high → rest height above bottom crop (higher yEnd = stops sooner on screen) */
  const fallDuration = 5.2;
  const yStart = 3.35;
  /** ~two steps lower on screen than prior 0.42 (higher yEnd = stops higher) */
  const yEnd = 0.22;
  /** Gentle bob after the fall so he hovers in frame instead of feeling glued */
  const floatAmp = 0.11;
  const floatPeriodSec = 5;

  useFrame(({ clock }) => {
    const g = groupRef.current;
    if (!g) {
      return;
    }
    const orb = orbitRef.current;
    const t = clock.elapsedTime;

    if (!fallDoneRef.current) {
      const u = Math.min(1, t / fallDuration);
      const eased = u * u;
      const fallY = yStart + (yEnd - yStart) * eased;
      if (u >= 1) {
        fallDoneRef.current = true;
        fallRestYRef.current = yEnd;
      }
      g.position.y = fallY;
      g.position.x = 0;
      const sway = 1 - u;
      g.rotation.z = Math.sin(t * 2.1) * 0.08 * sway + 0.22;
      g.rotation.y = Math.sin(t * 0.68) * 0.05 * sway + orb.azimuth;
      g.rotation.x = Math.sin(t * 0.92) * 0.05 * sway + 0.48 + orb.polar;
      return;
    }

    const hover =
      floatAmp * Math.sin((2 * Math.PI * t) / floatPeriodSec);
    g.position.y = fallRestYRef.current + hover;
    g.position.x = 0;
    g.rotation.z = 0.22;
    g.rotation.y = orb.azimuth;
    g.rotation.x = 0.48 + orb.polar;
  });

  return <group ref={groupRef}>{children}</group>;
}

function AstronautModel() {
  const gltf = useGLTF(MODEL_URL);
  return (
    <Center>
      <group rotation={[Math.PI, 0, 0]}>
        <group rotation={[0, Math.PI, 0]}>
          <group rotation={[0.12, -0.3, 0.06]}>
            <primitive object={gltf.scene} scale={MODEL_SCALE} position={[0, -0.72, 0]} />
          </group>
        </group>
      </group>
    </Center>
  );
}

function ModelLoader() {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="rounded-xl border border-white/15 bg-black/50 px-4 py-2 text-xs font-semibold text-cyan-200 backdrop-blur-sm">
        Loading 3D model... {Math.round(progress)}%
      </div>
    </Html>
  );
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full min-h-[240px] items-center justify-center px-6 text-center text-sm text-indigo-100/80">
          3D scene failed to initialize on this browser. Your portfolio content is still available
          while we keep improving compatibility.
        </div>
      );
    }

    return this.props.children;
  }
}

/** Pointer px → radians (orbit / swivel) */
const ORBIT_SENS = 0.0075;
/** Pitch limit so drag doesn’t flip through the poles (adjust for more / less tilt) */
const POLAR_LIMIT = Math.PI / 2 - 0.25;

export default function Hero({ base, navItems, page = "home" }) {
  const [modelReady, setModelReady] = useState(false);
  const orbitRef = useRef({ azimuth: 0, polar: 0 });
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });

  const onOrbitPointerDown = (e) => {
    draggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onOrbitPointerMove = (e) => {
    if (!draggingRef.current) {
      return;
    }
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    const orb = orbitRef.current;
    /* Horizontal → yaw follows pointer (drag right = rotate view to the right) */
    orb.azimuth += dx * ORBIT_SENS;
    /* Vertical → tilt (pitch), clamped */
    orb.polar -= dy * ORBIT_SENS;
    orb.polar = Math.max(-POLAR_LIMIT, Math.min(POLAR_LIMIT, orb.polar));
  };

  const onOrbitPointerUp = (e) => {
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* released */
    }
  };

  useEffect(() => {
    let isMounted = true;

    async function checkModelAvailability() {
      try {
        const response = await fetch(MODEL_URL, { method: "HEAD" });
        const size = Number(response.headers.get("content-length") ?? 0);
        if (isMounted) {
          setModelReady(response.ok && size > 0);
        }
      } catch {
        if (isMounted) {
          setModelReady(false);
        }
      }
    }

    checkModelAvailability();
    return () => {
      isMounted = false;
    };
  }, []);

  /** Photo layer — two additional brightness steps vs prior home polish. */
  const heroBgImage = {
    backgroundImage: `url("${base}backgrounds/projects-bg.png")`,
    backgroundSize: "cover",
    backgroundPosition: "center bottom",
    backgroundRepeat: "no-repeat",
    filter: "brightness(1.34)",
  };
  /** Lighter veil so the scene reads brighter without blowing out contrast */
  const heroBgOverlay = {
    background: `linear-gradient(rgba(12, 10, 28, 0.04), rgba(8, 6, 20, 0.11))`,
  };

  return (
    <section
      className={`relative isolate box-border w-full max-w-[100vw] overflow-x-clip overflow-y-hidden ${HERO_MIN_H}`}
      aria-label="Introduction"
    >
      <div
        className={`pointer-events-none absolute inset-0 -z-20 ${HERO_MIN_H}`}
        style={heroBgImage}
        aria-hidden
      />
      <div
        className={`pointer-events-none absolute inset-0 -z-[19] ${HERO_MIN_H}`}
        style={heroBgOverlay}
        aria-hidden
      />
      {/* Hit area: drag to orbit / swivel the figure (below nav) */}
      <div
        className={`absolute inset-x-0 bottom-0 top-16 z-[5] cursor-grab touch-none active:cursor-grabbing sm:top-20 md:top-24 ${HERO_MIN_H}`}
        style={{ touchAction: "none" }}
        onPointerDown={onOrbitPointerDown}
        onPointerMove={onOrbitPointerMove}
        onPointerUp={onOrbitPointerUp}
        onPointerCancel={onOrbitPointerUp}
        role="region"
        aria-label="Drag to rotate and view the astronaut from different angles"
      />

      {/* Full-frame canvas: WebGL clears alpha → page background (planet) shows through everywhere */}
      <div className={`pointer-events-none absolute inset-0 z-0 ${HERO_MIN_H}`}>
        <div className="absolute inset-0">
          <SceneErrorBoundary>
            <Canvas
              className="h-full w-full !bg-transparent"
              camera={{ position: [SCENE_SHIFT_X, 0.12, 3.85], fov: 42 }}
              gl={{ alpha: true, antialias: true, premultipliedAlpha: false }}
              onCreated={({ gl }) => {
                gl.setClearColor(0x000000, 0);
              }}
            >
              <ambientLight intensity={0.72} />
              <directionalLight position={[2.2, 2.1, 2.4]} intensity={1.12} color="#8ae8ff" />
              <pointLight position={[-1.8, -0.8, 1.2]} intensity={16} color="#f472b6" />

              <group position={[SCENE_SHIFT_X, SCENE_GROUP_Y, 0]}>
                <Suspense fallback={<ModelLoader />}>
                  {modelReady ? (
                    <FallingAstronaut orbitRef={orbitRef}>
                      <AstronautModel />
                    </FallingAstronaut>
                  ) : (
                    <FloatPlaceholder />
                  )}
                </Suspense>
              </group>
            </Canvas>
          </SceneErrorBoundary>
        </div>
      </div>

      {/* Left vignette for legibility — does not create a second “panel”; fades into planet */}
      <div
        className={`pointer-events-none absolute inset-0 z-[1] ${HERO_MIN_H} bg-gradient-to-r from-[#12182f]/88 via-[#12182f]/38 to-transparent sm:via-[#12182f]/28`}
        aria-hidden
      />

      {/* Nav + copy; pointer-events-none so orbit gestures reach the layer below except on links */}
      <div
        className={`pointer-events-none relative z-10 flex ${HERO_MIN_H} flex-col px-4 pb-[max(3rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-6 sm:pb-14 md:px-8 md:pb-16 md:pt-8 lg:px-12`}
      >
        <nav className="pointer-events-auto relative z-20 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-white/15 pb-4 sm:gap-x-6 sm:gap-y-3 sm:pb-5">
          <LitoBrandWithHint base={base} brandClassName="text-base sm:text-lg" mode="hint" />
          <ul className="flex max-w-[72%] flex-wrap items-center justify-end gap-x-2.5 gap-y-1 text-[0.7rem] font-semibold leading-tight min-[400px]:max-w-none sm:gap-x-5 sm:text-sm md:gap-8">
            {navItems.map((item) => {
              const active = isNavItemActive(page, item.label);
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] ${
                      active ? NAV_ACTIVE_LINK : NAV_ORANGE_LINK
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a href={`${base}contact.html`} className={`hidden sm:inline-flex ${START_PROJECT_CTA}`}>
            Start a Project
          </a>
        </nav>

        <div className="pointer-events-none grid min-h-0 flex-1 grid-cols-1 items-start gap-8 pt-8 sm:items-center sm:gap-10 sm:pt-10 lg:grid-cols-2 lg:gap-8 lg:pt-6">
          <div className="max-w-full min-w-0 sm:max-w-xl">
            <p className="mb-3 text-sm font-medium leading-snug tracking-wide text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.55)] sm:text-base">
              Hi, I&apos;m Lito — Founder &amp; Principal Software Engineer at LILsoft Engineering
            </p>
            <p className="mb-2 text-base font-medium leading-snug text-white drop-shadow-[0_1px_12px_rgba(0,0,0,0.5)] sm:text-lg md:text-xl">
              Custom Web Apps &amp; Booking Systems Built to
            </p>
            <h1 className="pointer-events-auto text-balance break-words font-bold tracking-tight text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.45)]">
              <span className="hero-secure-swivel hero-focal-hover inline-block text-4xl leading-[0.95] sm:text-6xl lg:text-7xl">
                <span className="hero-secure-gradient">Scale</span>
              </span>
              <span
                className="mt-2 block text-2xl font-semibold text-white/35 sm:text-3xl md:text-4xl lg:text-5xl"
                style={{ textShadow: "0 2px 24px rgba(0,0,0,0.35)" }}
              >
                Your Business
              </span>
              <span className="mt-4 block text-sm font-medium tracking-wide text-white/45 drop-shadow-[0_1px_8px_rgba(0,0,0,0.4)] sm:text-base">
                Full-Stack Architecture • Custom Portals • AI Automations — Based in Anaheim, CA
              </span>
            </h1>
            <div className="pointer-events-auto mt-7 flex flex-wrap gap-3 sm:mt-8">
              <a
                href={`${base}work.html`}
                className="inline-flex items-center justify-center rounded-full bg-[#FF8C42] px-5 py-2.5 text-sm font-bold text-[#0b1020] shadow-[0_0_18px_rgba(255,140,66,0.4)] transition hover:bg-[#ff9a5a] hover:shadow-[0_0_26px_rgba(255,140,66,0.55)]"
              >
                Explore Live Demos
              </a>
              <a
                href={`${base}contact.html`}
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/10"
              >
                Book a Discovery Call
              </a>
            </div>
          </div>
          {/* Right column: empty; astronaut renders in canvas behind — keeps copy clear of model */}
          <div className="hidden min-h-[200px] lg:block" aria-hidden />
        </div>
      </div>
    </section>
  );
}

function FloatPlaceholder() {
  const groupRef = useRef(null);
  useFrame(({ clock }) => {
    if (!groupRef.current) {
      return;
    }
    groupRef.current.rotation.y = clock.elapsedTime * 0.4;
  });
  return (
    <group ref={groupRef}>
      <SpinningShape />
    </group>
  );
}
