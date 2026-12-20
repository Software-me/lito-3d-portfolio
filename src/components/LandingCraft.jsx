import { Center, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Component, Suspense, useEffect, useRef, useState } from "react";
import { AdditiveBlending } from "three";

const SHIP_URL = `${import.meta.env.BASE_URL}models/spaceship-1.glb`;
const POLAR_LIMIT = Math.PI / 2 - 0.25;
const ORBIT_SENS = 0.0075;

function HoveringShip({ orbitRef, mobile }) {
  const gltf = useGLTF(SHIP_URL);
  const groupRef = useRef(null);

  useFrame(({ clock }) => {
    const g = groupRef.current;
    if (!g) {
      return;
    }
    const t = clock.elapsedTime;
    const orb = orbitRef.current;
    const duration = 6.8;
    const u = Math.min(1, t / duration);
    const eased = 1 - (1 - u) * (1 - u);
    const descend = 1.35 * (1 - eased);
    const settle = u >= 1 ? Math.sin(t * 0.75) * 0.04 : 0;
    /* Desktop hover stays put. On phones the pad sits lower, so the ship drops onto its center. */
    g.position.x = mobile ? 0 : 0.05;
    g.position.y = descend + settle - (mobile ? 0.44 : 0.05);
    g.rotation.y = orb.azimuth;
    g.rotation.x = orb.polar * 0.65;
    g.rotation.z = Math.sin(t * 0.35) * 0.02 * (1 - u);
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={gltf.scene} scale={0.33} rotation={[0.35, 0.15, 0]} />
        <LandingThrusters />
      </Center>
    </group>
  );
}

/** Downward landing glow and a beacon that eases off as the ship settles. */
function LandingThrusters() {
  const plume = useRef(null);
  const thrust = useRef(null);
  const beacon = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const settled = Math.min(1, t / 6.8);
    const shimmer = 0.6 + Math.sin(t * 4.2) * 0.4;
    const thrustAmount = (1 - settled * 0.85) * shimmer;
    const beaconAmount = (0.22 + (1 - settled) * 0.78) * (0.72 + Math.sin(t * 2.6) * 0.28);
    if (plume.current) {
      plume.current.opacity = 0.18 + thrustAmount * 0.45;
    }
    if (thrust.current) {
      thrust.current.intensity = 2.8 * thrustAmount;
    }
    if (beacon.current) {
      beacon.current.intensity = 2.2 * beaconAmount;
    }
  });

  return (
    <group>
      <mesh position={[0, -0.42, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.09, 0.32, 12]} />
        <meshBasicMaterial
          ref={plume}
          color="#67e8f9"
          transparent
          opacity={0.4}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <pointLight ref={thrust} position={[0, -0.36, 0]} color="#22d3ee" intensity={2} distance={1.8} decay={2} />
      <pointLight ref={beacon} position={[0, 0.38, 0]} color="#FF8C42" intensity={2} distance={2.2} decay={2} />
    </group>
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
      return null;
    }
    return this.props.children;
  }
}

/** Spaceship hovering over the contact-page landing pad. Drag to rotate. */
export default function LandingCraft() {
  const orbitRef = useRef({ azimuth: 0, polar: 0 });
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
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });

  const onPointerDown = (e) => {
    draggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!draggingRef.current) {
      return;
    }
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    const orb = orbitRef.current;
    orb.azimuth += dx * ORBIT_SENS;
    orb.polar = Math.max(-POLAR_LIMIT, Math.min(POLAR_LIMIT, orb.polar - dy * ORBIT_SENS));
  };

  const onPointerUp = (e) => {
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* released */
    }
  };

  return (
    <div
      className="relative z-10 mt-8 h-[42vh] min-h-[220px] w-full max-w-[440px] touch-none cursor-grab active:cursor-grabbing sm:ml-auto max-[768px]:fixed max-[768px]:bottom-[16%] max-[768px]:left-0 max-[768px]:mt-0 max-[768px]:h-[32vh] max-[768px]:min-h-0 max-[768px]:w-full max-[768px]:max-w-none lg:fixed lg:bottom-[13%] lg:right-[13%] lg:mt-0 lg:h-[300px] lg:w-[360px] lg:max-w-none"
      style={{ touchAction: "none" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="region"
      aria-label="Drag to rotate the spacecraft above the landing pad"
    >
      <SceneErrorBoundary>
        <Canvas
          className="h-full w-full !bg-transparent"
          camera={{ position: [0, 0.7, 4.4], fov: 36 }}
          gl={{ alpha: true, antialias: true, premultipliedAlpha: false }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[2.8, 1.2, -0.8]} intensity={1.45} color="#FF8C42" />
          <directionalLight position={[-2.6, 0.6, 1.6]} intensity={0.9} color="#38BDF8" />
          <pointLight position={[1.2, -0.2, 0.6]} intensity={6} color="#FF8C42" distance={6} decay={2} />
          <Suspense fallback={null}>
            <HoveringShip orbitRef={orbitRef} mobile={mobile} />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
