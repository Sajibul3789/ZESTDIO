"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import { useRef, useMemo, Suspense } from "react";
import * as THREE from "three";

export type SceneVariant = "core" | "app" | "commerce";

const palette: Record<
  SceneVariant,
  {
    wire: string;
    core: string;
    emissive: string;
    center: string;
    ring1: string;
    ring2: string;
    dots: string[];
  }
> = {
  core: {
    wire: "#62b6cb",
    core: "#67e8f9",
    emissive: "#22d3ee",
    center: "#8b5cf6",
    ring1: "#4b9db0",
    ring2: "#386c80",
    dots: ["#5eead4", "#38bdf8", "#a78bfa", "#67e8f9", "#e2e8f0"],
  },
  app: {
    wire: "#7c9cff",
    core: "#818cf8",
    emissive: "#4f46e5",
    center: "#38e8ff",
    ring1: "#5b7cfa",
    ring2: "#3b4f9e",
    dots: ["#38e8ff", "#818cf8", "#c4b5fd", "#60a5fa", "#f8fafc"],
  },
  commerce: {
    wire: "#e6b88a",
    core: "#fbbf24",
    emissive: "#d97706",
    center: "#38e8ff",
    ring1: "#d99b5e",
    ring2: "#8a5a36",
    dots: ["#fde68a", "#38e8ff", "#fb923c", "#f8fafc", "#67e8f9"],
  },
};

function GeodesicCore({ variant }: { variant: SceneVariant }) {
  const c = palette[variant];
  const wireRef = useRef<THREE.Mesh>(null!);
  const innerRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    wireRef.current.rotation.y += delta * 0.18;
    wireRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    innerRef.current.rotation.y -= delta * 0.28;
  });

  return (
    <group>
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[2.05, 1]} />
        <meshBasicMaterial
          color={c.wire}
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>

      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial
          color={c.core}
          emissive={c.emissive}
          emissiveIntensity={0.7}
          roughness={0.22}
          metalness={0.18}
          flatShading
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshBasicMaterial color={c.center} />
      </mesh>
    </group>
  );
}

function OrbitalRings({ variant }: { variant: SceneVariant }) {
  const c = palette[variant];
  const groupRef = useRef<THREE.Group>(null!);
  useFrame((_s, delta) => {
    groupRef.current.rotation.z += delta * 0.08;
    groupRef.current.rotation.y += delta * 0.1;
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[2.95, 0.012, 16, 140]} />
        <meshBasicMaterial color={c.ring1} transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[Math.PI / 2.9, -0.4, 0.5]}>
        <torusGeometry args={[3.25, 0.01, 16, 140]} />
        <meshBasicMaterial color={c.ring2} transparent opacity={0.42} />
      </mesh>
    </group>
  );
}

function OrbitingDots({ variant }: { variant: SceneVariant }) {
  const c = palette[variant];
  const groupRef = useRef<THREE.Group>(null!);
  const dots = useMemo(
    () => [
      { r: 3.0, y: 0.7, speed: 0.4, phase: 0.2, size: 0.09, color: c.dots[0] },
      {
        r: 2.7,
        y: -0.9,
        speed: 0.55,
        phase: 2.1,
        size: 0.075,
        color: c.dots[1],
      },
      {
        r: 3.2,
        y: 1.3,
        speed: 0.32,
        phase: 4.0,
        size: 0.085,
        color: c.dots[2],
      },
      { r: 2.5, y: 0.2, speed: 0.48, phase: 5.2, size: 0.06, color: c.dots[3] },
      {
        r: 3.1,
        y: -1.1,
        speed: 0.38,
        phase: 1.3,
        size: 0.07,
        color: c.dots[4],
      },
    ],
    [c],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, i) => {
      const d = dots[i];
      const angle = t * d.speed + d.phase;
      child.position.set(Math.cos(angle) * d.r, d.y, Math.sin(angle) * d.r);
    });
  });

  return (
    <group ref={groupRef}>
      {dots.map((d, i) => (
        <mesh key={i}>
          <sphereGeometry args={[d.size, 12, 12]} />
          <meshBasicMaterial color={d.color} />
        </mesh>
      ))}
    </group>
  );
}

export default function Scene({
  variant = "core",
  className = "h-[360px] w-full sm:h-[460px] lg:h-[560px]",
}: {
  variant?: SceneVariant;
  className?: string;
}) {
  const c = palette[variant];

  return (
    <div className={`relative w-full ${className}`}>
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 55% 45%, ${c.emissive}26, transparent 65%)`,
        }}
      />

      <Suspense
        fallback={
          <div className="flex h-full items-center justify-center font-tech-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
            [ initializing core ]
          </div>
        }
      >
        <Canvas
          camera={{ position: [0, 0, 7.6], fov: 44 }}
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
        >
          <ambientLight intensity={0.75} color="#e2f5fa" />
          <directionalLight
            position={[6, 8, 6]}
            intensity={1.8}
            color="#ffffff"
          />
          <pointLight position={[-6, -4, -4]} intensity={1.3} color={c.core} />

          <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.45}>
            <GeodesicCore variant={variant} />
          </Float>

          <OrbitalRings variant={variant} />
          <OrbitingDots variant={variant} />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}
