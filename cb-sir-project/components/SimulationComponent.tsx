"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

const g = 9.8;

type Mode = "projectile" | "elasticity" | "ray-optics" | "thermodynamics" | "dc-circuits";

type SimulationProps = {
  mode: Mode;
};

export default function SimulationComponent({ mode }: SimulationProps) {
  const [velocity, setVelocity] = useState(30);
  const [angle, setAngle] = useState(45);
  const [youngModulus, setYoungModulus] = useState(100);
  const [focalLength, setFocalLength] = useState(120);

  const projectileData = useMemo(() => {
    const angleRad = (angle * Math.PI) / 180;
    const range = (velocity ** 2 * Math.sin(2 * angleRad)) / g;
    const maxHeight = (velocity ** 2 * Math.sin(angleRad) ** 2) / (2 * g);

    const points = Array.from({ length: 40 }, (_, i) => {
      const t = (i / 39) * ((2 * velocity * Math.sin(angleRad)) / g);
      const x = velocity * Math.cos(angleRad) * t;
      const y = velocity * Math.sin(angleRad) * t - 0.5 * g * t ** 2;
      return `${(x / Math.max(range, 1)) * 460},${220 - (y / Math.max(maxHeight, 1)) * 190}`;
    }).join(" ");

    return { range, maxHeight, points };
  }, [angle, velocity]);

  const renderModule = () => {
    if (mode === "projectile") {
      return (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              Velocity (m/s): {velocity}
              <input
                type="range"
                min={10}
                max={80}
                value={velocity}
                onChange={(e) => setVelocity(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <label className="text-sm">
              Angle (°): {angle}
              <input
                type="range"
                min={10}
                max={80}
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="w-full"
              />
            </label>
          </div>
          <svg viewBox="0 0 480 240" className="h-56 w-full rounded-3xl bg-slate-950/60 p-2">
            <line x1="0" y1="220" x2="480" y2="220" className="stroke-cyan-200/60" strokeWidth={2} />
            <polyline
              points={projectileData.points}
              fill="none"
              stroke="url(#traj)"
              strokeWidth={4}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="traj" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
          <p className="text-sm text-cyan-100">
            Range: <strong>{projectileData.range.toFixed(2)} m</strong> | Max Height: <strong>{projectileData.maxHeight.toFixed(2)} m</strong>
          </p>
        </div>
      );
    }

    if (mode === "elasticity") {
      const points = Array.from({ length: 20 }, (_, i) => {
        const strain = i / 20;
        const stress = strain < 0.6 ? youngModulus * strain : youngModulus * 0.6 + (strain - 0.6) * 25;
        return `${40 + strain * 400},${220 - stress}`;
      }).join(" ");

      return (
        <div className="space-y-4">
          <label className="text-sm">
            Young's Modulus (scaled): {youngModulus}
            <input
              type="range"
              min={50}
              max={160}
              value={youngModulus}
              onChange={(e) => setYoungModulus(Number(e.target.value))}
              className="w-full"
            />
          </label>
          <svg viewBox="0 0 480 240" className="h-56 w-full rounded-3xl bg-slate-950/60 p-2">
            <line x1="40" y1="220" x2="460" y2="220" stroke="#a5b4fc" strokeWidth={2} />
            <line x1="40" y1="220" x2="40" y2="20" stroke="#a5b4fc" strokeWidth={2} />
            <polyline points={points} fill="none" stroke="#22d3ee" strokeWidth={4} />
          </svg>
          <p className="text-sm text-cyan-100">Linear region and plastic region shown with dynamic slope.</p>
        </div>
      );
    }

    if (mode === "ray-optics") {
      const objectX = 80;
      const lensX = 240;
      const imageX = lensX + (focalLength * 100) / (100 - focalLength / 2);

      return (
        <div className="space-y-4">
          <label className="text-sm">
            Focal Length: {focalLength} px
            <input
              type="range"
              min={60}
              max={200}
              value={focalLength}
              onChange={(e) => setFocalLength(Number(e.target.value))}
              className="w-full"
            />
          </label>
          <svg viewBox="0 0 480 240" className="h-56 w-full rounded-3xl bg-slate-950/60 p-2">
            <line x1="0" y1="120" x2="480" y2="120" stroke="#f8fafc" strokeOpacity="0.4" strokeWidth={2} />
            <line x1={lensX} y1="30" x2={lensX} y2="210" stroke="#22d3ee" strokeWidth={4} />
            <line x1={objectX} y1="120" x2={objectX} y2="70" stroke="#a855f7" strokeWidth={4} />
            <line x1={objectX} y1="70" x2={lensX} y2="120" stroke="#22d3ee" strokeWidth={3} />
            <line x1={objectX} y1="70" x2={lensX} y2="70" stroke="#22d3ee" strokeWidth={3} />
            <line x1={lensX} y1="70" x2={imageX} y2="170" stroke="#f43f5e" strokeWidth={3} />
            <line x1={imageX} y1="120" x2={imageX} y2="170" stroke="#f43f5e" strokeWidth={4} />
          </svg>
          <p className="text-sm text-cyan-100">Toggle focal length to observe real/virtual image shift conceptually.</p>
        </div>
      );
    }

    if (mode === "thermodynamics") {
      return (
        <div className="space-y-4">
          <svg viewBox="0 0 480 240" className="h-56 w-full rounded-3xl bg-slate-950/60 p-2">
            <line x1="40" y1="220" x2="460" y2="220" stroke="#e2e8f0" strokeOpacity="0.4" strokeWidth={2} />
            <line x1="40" y1="220" x2="40" y2="20" stroke="#e2e8f0" strokeOpacity="0.4" strokeWidth={2} />
            <motion.path
              d="M90,180 C150,80 250,80 300,130 C340,160 350,190 320,200 C210,210 140,210 90,180 Z"
              fill="rgba(34,211,238,0.15)"
              stroke="#22d3ee"
              strokeWidth={4}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
            />
          </svg>
          <p className="text-sm text-cyan-100">Animated P-V loop visualizing Carnot cycle stages.</p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <p className="text-sm text-cyan-100">Drag and drop resistor blocks into series/parallel zones (logic stub for expansion).</p>
        <div className="grid grid-cols-3 gap-3">
          {["2Ω", "4Ω", "6Ω"].map((item) => (
            <div key={item} draggable className="rounded-2xl border-2 border-cyan-300/40 bg-white/10 p-4 text-center">
              {item}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className="glass-panel rounded-[2rem] p-6">
      <h3 className="mb-4 font-[family-name:var(--font-orbitron)] text-xl text-cyan-200">Interactive Simulation</h3>
      {renderModule()}
    </section>
  );
}
