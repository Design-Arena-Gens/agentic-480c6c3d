"use client";
import React, { useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

function Rotator() {
  const mesh = React.useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    mesh.current.rotation.x = Math.sin(t / 2) / 3;
    mesh.current.rotation.y = t / 2.5;
  });
  const mat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color("#9b87f5"),
    metalness: 0.6,
    roughness: 0.25,
    emissive: new THREE.Color("#221145"),
    emissiveIntensity: 0.4
  }), []);
  return (
    <mesh ref={mesh} castShadow>
      <torusKnotGeometry args={[2.1, 0.6, 180, 16]} />
      <primitive object={mat} attach="material" />
    </mesh>
  );
}

function GlowRing() {
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, -1.2, 0]}> 
      <ringGeometry args={[3.1, 3.6, 128]} />
      <meshBasicMaterial color="#00d4ff" transparent opacity={0.35} />
    </mesh>
  );
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 1.5, 7], fov: 55 }} shadows>
      <color attach="background" args={["transparent"]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
      <Stars radius={50} depth={20} count={2000} factor={4} saturation={0} fade speed={0.6} />
      <GlowRing />
      <Rotator />
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.6} />
    </Canvas>
  );
}
