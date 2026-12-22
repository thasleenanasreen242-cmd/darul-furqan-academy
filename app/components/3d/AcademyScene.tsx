"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, RoundedBox, Sparkles } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function PointedArch({ position = [0, 0, 0], scale = 1 }: { position?: [number, number, number]; scale?: number }) {
  const shape = new THREE.Shape();
  shape.moveTo(-1.8, 0);
  shape.lineTo(-1.8, 2.35);
  shape.quadraticCurveTo(-1.8, 3.05, 0, 4.05);
  shape.quadraticCurveTo(1.8, 3.05, 1.8, 2.35);
  shape.lineTo(1.8, 0);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.045, bevelThickness: 0.045 });
  return (
    <mesh position={position} scale={scale} geometry={geometry}>
      <meshStandardMaterial color="#b58b48" metalness={0.72} roughness={0.28} />
    </mesh>
  );
}

function Lantern({ position, delay = 0 }: { position: [number, number, number]; delay?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.7 + delay) * 0.09;
      ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.8 + delay) * 0.07;
    }
  });
  return (
    <group ref={ref} position={position}>
      <mesh position={[0, 0.55, 0]}><cylinderGeometry args={[0.012, 0.012, 1.1, 8]} /><meshStandardMaterial color="#c9a45c" metalness={0.8} /></mesh>
      <mesh position={[0, -0.12, 0]}><octahedronGeometry args={[0.32, 0]} /><meshStandardMaterial color="#b98c43" metalness={0.82} roughness={0.2} emissive="#9b6c25" emissiveIntensity={0.25} /></mesh>
      <mesh position={[0, -0.12, 0]}><sphereGeometry args={[0.18, 16, 12]} /><meshStandardMaterial color="#f4d58c" emissive="#d6a84f" emissiveIntensity={1.8} transparent opacity={0.8} /></mesh>
      <pointLight position={[0, -0.12, 0]} color="#e7bd70" intensity={1.4} distance={4} />
    </group>
  );
}

function QuranStand({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} rotation={[0, -0.18, 0]}>
      <mesh position={[0, 0.55, 0]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.85, 0.08, 0.85]} /><meshStandardMaterial color="#9b6b31" metalness={0.48} roughness={0.35} /></mesh>
      <mesh position={[-0.28, 0.26, 0]} rotation={[0, 0, -0.28]}><boxGeometry args={[0.07, 0.68, 0.07]} /><meshStandardMaterial color="#9b6b31" /></mesh>
      <mesh position={[0.28, 0.26, 0]} rotation={[0, 0, 0.28]}><boxGeometry args={[0.07, 0.68, 0.07]} /><meshStandardMaterial color="#9b6b31" /></mesh>
      <mesh position={[0, 0.82, 0]} rotation={[-0.2, 0, 0]}><boxGeometry args={[0.72, 0.12, 0.54]} /><meshStandardMaterial color="#073f32" metalness={0.35} roughness={0.3} /></mesh>
      <mesh position={[0, 0.9, 0]} rotation={[-0.2, 0, 0]}><boxGeometry args={[0.62, 0.035, 0.46]} /><meshStandardMaterial color="#d4b46c" metalness={0.55} roughness={0.35} /></mesh>
    </group>
  );
}

function AcademyInterior() {
  const architecture = useRef<THREE.Group>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    const move = (event: PointerEvent) => setPointer({ x: (event.clientX / window.innerWidth - 0.5) * 0.28, y: (event.clientY / window.innerHeight - 0.5) * 0.12 });
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScroll(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("scroll", onScroll); };
  }, []);
  useFrame((state, delta) => {
    if (architecture.current) {
      architecture.current.rotation.y = THREE.MathUtils.damp(architecture.current.rotation.y, pointer.x + Math.sin(state.clock.elapsedTime * 0.12) * 0.025, 3, delta);
      architecture.current.rotation.x = THREE.MathUtils.damp(architecture.current.rotation.x, -pointer.y, 3, delta);
    }
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 0.2 + scroll * 0.28, 2, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, 10.5 + scroll * 1.1, 2, delta);
    state.camera.lookAt(0, 1.45, 0);
  });
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 8, 5]} intensity={2.1} color="#fff0ce" />
      <pointLight position={[0, 3, 1]} intensity={8} distance={16} color="#d4a85d" />
      <pointLight position={[-5, 1, -2]} intensity={3} distance={12} color="#0c8a63" />
      <Environment preset="night" />
      <group ref={architecture}>
        <mesh position={[0, -0.12, -2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[28, 25]} /><meshStandardMaterial color="#082f27" metalness={0.28} roughness={0.72} /></mesh>
        <PointedArch position={[-2.05, -0.02, -2.4]} scale={1.22} />
        <PointedArch position={[2.05, -0.02, -2.4]} scale={1.22} />
        <PointedArch position={[-6.1, -0.02, -4.8]} scale={0.82} />
        <PointedArch position={[6.1, -0.02, -4.8]} scale={0.82} />
        <mesh position={[0, 2.45, -2.55]}><sphereGeometry args={[1.55, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#0b5942" metalness={0.58} roughness={0.3} side={THREE.DoubleSide} /></mesh>
        {[-4.2, 4.2].map((x) => <group key={x} position={[x, 0, -2.5]}><mesh position={[0, 1.55, 0]}><cylinderGeometry args={[0.22, 0.3, 3.1, 24]} /><meshStandardMaterial color="#d2b36f" metalness={0.72} roughness={0.3} /></mesh><mesh position={[0, 3.15, 0]}><cylinderGeometry args={[0.38, 0.38, 0.16, 24]} /><meshStandardMaterial color="#b58b48" metalness={0.8} /></mesh></group>)}
        <mesh position={[0, 1.7, -2.2]}><planeGeometry args={[2.6, 2.6]} /><meshBasicMaterial color="#d4ad61" transparent opacity={0.08} /></mesh>
        <QuranStand position={[0, -0.02, 1.2]} />
        <Lantern position={[-3.2, 3.3, 0]} delay={0.4} />
        <Lantern position={[3.2, 3.6, -0.2]} delay={1.2} />
        <Lantern position={[0, 4.2, -2]} delay={2.1} />
        <Float speed={0.6} rotationIntensity={0.1} floatIntensity={0.16}><mesh position={[0, 1.1, -1.95]}><torusGeometry args={[1.05, 0.018, 8, 72]} /><meshStandardMaterial color="#e0bd72" emissive="#a77c36" emissiveIntensity={0.7} metalness={0.85} /></mesh></Float>
      </group>
      <Sparkles count={85} scale={[16, 8, 12]} size={1.8} speed={0.18} color="#d8bd80" opacity={0.48} />
    </>
  );
}

export default function AcademyScene() {
  return (
    <div className="academy-3d-scene" aria-hidden="true">
      <Canvas camera={{ position: [0, 0.2, 10.5], fov: 48 }} dpr={[1, 1.35]} gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}>
        <color attach="background" args={["#031e18"]} />
        <fog attach="fog" args={["#031e18", 9, 24]} />
        <AcademyInterior />
      </Canvas>
      <div className="academy-3d-vignette" />
    </div>
  );
}
