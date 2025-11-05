"use client";
import dynamic from "next/dynamic";
import React from "react";

const Scene = dynamic(() => import("./three/Scene"), { ssr: false });

export default function Hero3D() {
  return (
    <section className="hero section">
      <Scene />
      <div className="heroOverlay">
        <div>
          {/* Translated content is provided by parent */}
        </div>
      </div>
    </section>
  );
}
