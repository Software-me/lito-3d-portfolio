import { Center, Html, useGLTF, useProgress } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdditiveBlending } from "three";
import { Component, Suspense, useEffect, useRef, useState } from "react";
import SiteNav from "../components/SiteNav";

const MODEL_URL = `${import.meta.env.BASE_URL}models/space-shuttle-orbiter.glb`;

/** Horizontal placement on desktop (world X); higher = farther right, toward the ringed planet */
const SCENE_SHIFT_X = 0.95;
/** Vertical offset of the astronaut group (higher = closer to Secure line on screen) */
const SCENE_GROUP_Y = 0.14;

/** Orbiter is ~2.3 units long; this scale keeps it beside the planet without covering copy */
/** ~33% smaller than the previous 0.78 so the orbiter stays sleek beside the planet */
const MODEL_SCALE = 0.52;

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

function FlyingShuttle({ children, orbitRef, compact }) {
  const groupRef = useRef(null);

  useFrame(({ clock }) => {
    const g = groupRef.current;
    if (!g) {
      return;
    }
    const orb = orbitRef.current;
    const t = clock.elapsedTime;
    /* Original approach stays at the slower 11s pace and ends on the side pose. */
    const stage1 = 11;
    const stage2 = 5.5;
    const done = t >= stage1 + stage2;
    const startX = compact ? -2.7 : -4.8;
    const holdX = compact ? 0.02 : 0.18;
    const startY = compact ? 0.72 : 0.98;
    const holdY = compact ? 0.02 : 0.06;
    /* After the side pose, ease toward the planet center. */
    const endX = compact ? 0.02 : 0.16;
    const endY = compact ? 0.08 : 0.12;
    const dragYaw = done ? orb.azimuth : 0;
    const dragPitch = done ? orb.polar : 0;

    if (t < stage1) {
      const u = t / stage1;
      const eased = u * u * (3 - 2 * u);
      const climb = Math.min(1, Math.max(0, (u - 0.68) / 0.32));
      const climbEase = climb * climb * (3 - 2 * climb);
      g.position.x = startX + (holdX - startX) * eased;
      g.position.y = startY + (holdY - startY) * eased;
      g.rotation.y = Math.PI + dragYaw;
      g.rotation.x = -0.12 - 0.28 * climbEase + dragPitch;
      g.rotation.z = 0.22 + 0.1 * climbEase + Math.sin(t * 0.36) * 0.025;
    } else {
      const u = Math.min(1, (t - stage1) / stage2);
      const eased = u * u * (3 - 2 * u);
      g.position.x = holdX + (endX - holdX) * eased;
      g.position.y = holdY + (endY - holdY) * eased;
      if (done) {
        g.position.x += Math.sin(t * 0.28) * 0.016;
        g.position.y += Math.sin(t * 0.42) * 0.028;
      }
      /* From the side pose, slowly turn the nose up and inward toward the planet. */
      g.rotation.y = Math.PI + 1.28 * eased + dragYaw;
      g.rotation.x = -0.4 + 0.95 * eased + dragPitch;
      g.rotation.z = 0.32 - 0.14 * eased + Math.sin(t * 0.36) * 0.02;
    }
  });

  return <group ref={groupRef}>{children}</group>;
}

function ShuttleModel() {
  const gltf = useGLTF(MODEL_URL);
  return (
    <Center>
      <primitive object={gltf.scene} scale={MODEL_SCALE}>
        <ShuttleThrusters />
      </primitive>
    </Center>
  );
}

/** Soft cyan exhaust at the tail (+X). Nose is -X, so this trails behind the orbiter. */
function ShuttleThrusters() {
  const plumes = useRef([]);
  const exhaust = useRef(null);

  useFrame(({ clock }) => {
    const shimmer = 0.62 + Math.sin(clock.elapsedTime * 7.2) * 0.28 + Math.sin(clock.elapsedTime * 13) * 0.1;
    plumes.current.forEach((material) => {
      if (material) {
        material.opacity = 0.22 + shimmer * 0.42;
      }
    });
    if (exhaust.current) {
      exhaust.current.intensity = 3.4 * shimmer;
    }
  });

  return (
    <group position={[0.42, 0.02, 0]}>
      {[-0.16, 0.16].map((offset, index) => (
        <mesh key={offset} position={[0.2, 0, offset]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.12, 0.55, 12]} />
          <meshBasicMaterial
            ref={(material) => {
              plumes.current[index] = material;
            }}
            color="#67e8f9"
            transparent
            opacity={0.5}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
      <pointLight ref={exhaust} color="#22d3ee" intensity={3.2} distance={1.8} decay={2} />
    </group>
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
  const [compact, setCompact] = useState(false);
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
    const mq = window.matchMedia("(max-width: 1023px)");
    const syncCompact = () => setCompact(mq.matches);
    syncCompact();
    mq.addEventListener("change", syncCompact);
    return () => {
      isMounted = false;
      mq.removeEventListener("change", syncCompact);
    };
  }, []);

  /**
   * Custom cosmic hero art: dark navy on the left keeps copy legible; ringed coral planet on the right.
   * Anchored right (vertical ~68%) so the planet stays in frame on wide, short hero crops.
   */
  const heroBgImage = {
    backgroundImage: `url("${base}backgrounds/hero-bg.png")`,
    backgroundSize: "cover",
    backgroundPosition: "right 68%",
    backgroundRepeat: "no-repeat",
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
      {/* Drag layer matches the shuttle stage: lower band on phones, full frame on desktop */}
      <div
        className="absolute inset-x-0 bottom-0 z-[5] h-[46vh] min-h-[240px] cursor-grab touch-none active:cursor-grabbing lg:inset-0 lg:h-auto"
        style={{ touchAction: "none" }}
        onPointerDown={onOrbitPointerDown}
        onPointerMove={onOrbitPointerMove}
        onPointerUp={onOrbitPointerUp}
        onPointerCancel={onOrbitPointerUp}
        role="region"
        aria-label="Drag to rotate the 3D spacecraft in flight"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[46vh] min-h-[240px] lg:inset-0 lg:h-auto">
        <div className="absolute inset-0">
          <SceneErrorBoundary>
            <Canvas
              className="h-full w-full !bg-transparent"
              camera={{ position: [compact ? 0 : SCENE_SHIFT_X, 0.12, 3.85], fov: 42 }}
              gl={{ alpha: true, antialias: true, premultipliedAlpha: false }}
              onCreated={({ gl }) => {
                gl.setClearColor(0x000000, 0);
              }}
            >
              <ambientLight intensity={0.7} />
              <directionalLight position={[3.4, 0.8, -0.6]} intensity={1.65} color="#FF8C42" />
              <directionalLight position={[-3.2, 0.5, 1.8]} intensity={0.95} color="#38BDF8" />
              <pointLight position={[1.6, 0.15, 0.4]} intensity={8} color="#FF8C42" distance={8} decay={2} />

              <group position={[compact ? 0 : SCENE_SHIFT_X, SCENE_GROUP_Y, 0]}>
                <Suspense fallback={<ModelLoader />}>
                  {modelReady ? (
                    <FlyingShuttle orbitRef={orbitRef} compact={compact}>
                      <ShuttleModel />
                    </FlyingShuttle>
                  ) : (
                    <FloatPlaceholder />
                  )}
                </Suspense>
              </group>
            </Canvas>
          </SceneErrorBoundary>
        </div>
      </div>

      {/* Left vignette for legibility on desktop; top fade on phones so copy stays clear of the shuttle */}
      <div
        className={`pointer-events-none absolute inset-0 z-[1] ${HERO_MIN_H} bg-gradient-to-b from-[#12182f]/80 via-[#12182f]/20 to-transparent lg:bg-gradient-to-r lg:from-[#12182f]/88 lg:via-[#12182f]/28 lg:to-transparent`}
        aria-hidden
      />

      <div
        className={`pointer-events-none relative z-10 flex ${HERO_MIN_H} flex-col px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-6 md:px-8 md:pt-8 lg:px-12`}
      >
        <SiteNav base={base} navItems={navItems} page={page} variant="hero" />

        <div className="pointer-events-none grid min-h-0 flex-1 grid-cols-1 items-start gap-6 pt-6 sm:pt-8 lg:grid-cols-2 lg:items-center lg:gap-8 lg:pt-6">
          <div className="max-w-full min-w-0 sm:max-w-xl">
            <p className="mb-3 text-sm font-medium leading-snug tracking-wide text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.55)] sm:text-base">
              Hi, I&apos;m Lito, Principal Software Engineer at LILsoft Engineering
            </p>
            <p className="mb-2 text-base font-medium leading-snug text-white drop-shadow-[0_1px_12px_rgba(0,0,0,0.5)] sm:text-lg md:text-xl">
              Custom Web Apps &amp; Booking Systems Built to Scale Your
            </p>
            <h1 className="pointer-events-auto text-balance break-words font-bold tracking-tight text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.45)]">
              <span className="hero-secure-swivel hero-focal-hover mt-1 inline-block whitespace-nowrap text-[1.6rem] leading-[0.95] sm:text-[2.55rem] lg:text-[3.2rem]">
                <span className="hero-secure-gradient">Business</span>
              </span>
              <span className="mt-4 block text-sm font-medium tracking-wide text-white/45 drop-shadow-[0_1px_8px_rgba(0,0,0,0.4)] sm:text-base">
                Full-Stack Architecture • Custom Portals • AI Automations — Based in Anaheim, CA
              </span>
            </h1>
            <div className="pointer-events-auto mt-6 flex flex-wrap gap-3 sm:mt-8">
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
          {/* Phone/tablet spacer keeps copy above the shuttle stage */}
          <div className="h-[42vh] min-h-[220px] lg:hidden" aria-hidden />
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
