import { Center, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Component, Suspense, useRef } from "react";

const SHIP_URL = `${import.meta.env.BASE_URL}models/spaceship-1.glb`;
const POLAR_LIMIT = Math.PI / 2 - 0.25;
const ORBIT_SENS = 0.0075;

function HoveringShip({ orbitRef }) {
  const gltf = useGLTF(SHIP_URL);
  const groupRef = useRef(null);

  useFrame(({ clock }) => {
    const g = groupRef.current;
    if (!g) {
      return;
    }
    const t = clock.elapsedTime;
    const orb = orbitRef.current;
    const duration = 3.4;
    const u = Math.min(1, t / duration);
    const eased = 1 - (1 - u) * (1 - u);
    const descend = 1.8 * (1 - eased);
    const settle = u >= 1 ? Math.sin(t * 1.5) * 0.055 : 0;
    g.position.y = descend + settle;
    g.rotation.y = orb.azimuth;
    g.rotation.x = orb.polar * 0.65;
    g.rotation.z = Math.sin(t * 0.7) * 0.03 * (1 - u);
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={gltf.scene} scale={0.5} rotation={[0.2, 0.55, 0]} />
      </Center>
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
      className="relative z-20 mt-8 h-[42vh] min-h-[220px] w-full max-w-[440px] touch-none cursor-grab active:cursor-grabbing sm:ml-auto lg:fixed lg:bottom-[7%] lg:right-[16%] lg:mt-0 lg:h-[360px] lg:w-[460px] lg:max-w-none"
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
          <ambientLight intensity={0.85} />
          <directionalLight position={[2.4, 3, 2]} intensity={1.35} color="#ffd0a8" />
          <pointLight position={[-1.2, 0.4, 1.4]} intensity={12} color="#ff8c42" />
          <Suspense fallback={null}>
            <HoveringShip orbitRef={orbitRef} />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
