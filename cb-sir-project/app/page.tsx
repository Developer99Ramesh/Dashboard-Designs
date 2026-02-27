"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Brain,
  Calculator,
  Copy,
  ExternalLink,
  Search,
  SunMoon,
} from "lucide-react";
import { useMemo, useState } from "react";
import SimulationComponent from "../components/SimulationComponent";

type Chapter = {
  name: string;
  description: string;
  formulae: string[];
  simulationMode: "projectile" | "elasticity" | "ray-optics" | "thermodynamics" | "dc-circuits";
};

const chapters: Chapter[] = [
  { name: "Kinematics", description: "Motion in one and two dimensions with vectors.", formulae: ["v = u + at", "s = ut + 1/2 at²"], simulationMode: "projectile" },
  { name: "Projectile", description: "2D motion under gravity with range and peak height.", formulae: ["R = u²sin(2θ)/g", "H = u²sin²θ/2g"], simulationMode: "projectile" },
  { name: "Laws of Motion", description: "Newton's laws and free-body analysis.", formulae: ["F = ma", "P = F/A"], simulationMode: "dc-circuits" },
  { name: "Work-Energy", description: "Work-energy theorem and conservation principles.", formulae: ["W = F·s", "KE = 1/2 mv²"], simulationMode: "dc-circuits" },
  { name: "Circular Motion", description: "Centripetal force and angular variables.", formulae: ["a₍c₎ = v²/r", "F₍c₎ = mv²/r"], simulationMode: "dc-circuits" },
  { name: "Gravitation", description: "Universal law and field concepts.", formulae: ["F = Gm₁m₂/r²", "V = -GM/r"], simulationMode: "dc-circuits" },
  { name: "Elasticity", description: "Stress-strain behavior and elastic modulus.", formulae: ["Stress = F/A", "Y = (F/A)/(ΔL/L)"], simulationMode: "elasticity" },
  { name: "Fluid Mechanics", description: "Pressure, buoyancy, viscosity, Bernoulli theorem.", formulae: ["P = ρgh", "A₁v₁ = A₂v₂"], simulationMode: "dc-circuits" },
  { name: "SHM", description: "Periodic oscillation and restoring force.", formulae: ["x = Asin(ωt)", "T = 2π√(m/k)"], simulationMode: "dc-circuits" },
  { name: "Wave Motion", description: "Wave equation, phase, and superposition.", formulae: ["v = fλ", "y = Asin(kx - ωt)"], simulationMode: "dc-circuits" },
  { name: "Thermal Physics", description: "Temperature, expansion, and kinetic theory.", formulae: ["ΔL = αLΔT", "PV = nRT"], simulationMode: "thermodynamics" },
  { name: "Heat & Thermo", description: "Heat transfer and laws of thermodynamics.", formulae: ["Q = mcΔT", "η = 1 - Tc/Th"], simulationMode: "thermodynamics" },
  { name: "Electrostatics", description: "Charge, field, potential and Gauss law.", formulae: ["F = kq₁q₂/r²", "E = F/q"], simulationMode: "dc-circuits" },
  { name: "Capacitors", description: "Capacitance and energy storage.", formulae: ["C = Q/V", "U = 1/2 CV²"], simulationMode: "dc-circuits" },
  { name: "DC Circuits", description: "Kirchhoff laws and resistor networks.", formulae: ["V = IR", "P = VI"], simulationMode: "dc-circuits" },
  { name: "Magnetic Effects", description: "Fields due to currents and force laws.", formulae: ["F = qvBsinθ", "B = μ₀I/2πr"], simulationMode: "dc-circuits" },
  { name: "Ray Optics", description: "Refraction, reflection, and imaging.", formulae: ["1/f = 1/v + 1/u", "m = v/u"], simulationMode: "ray-optics" },
  { name: "Semiconductors", description: "P-N junction and logic devices.", formulae: ["I = I₀(e^{qV/kT} - 1)", "Gain = Ic/Ib"], simulationMode: "dc-circuits" },
];

const resources = [
  ["PhET Simulations", "https://phet.colorado.edu/"],
  ["HyperPhysics", "http://hyperphysics.phy-astr.gsu.edu/"],
  ["Khan Academy Physics", "https://www.khanacademy.org/science/physics"],
  ["MIT OpenCourseWare", "https://ocw.mit.edu/"],
  ["NASA STEM", "https://www.nasa.gov/stem/"],
] as const;

export default function DashboardPage() {
  const [query, setQuery] = useState("");
  const [currentChapter, setCurrentChapter] = useState(chapters[0]);
  const [teachingMode, setTeachingMode] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const filtered = useMemo(
    () => chapters.filter((c) => c.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  const askCbAi = async () => {
    if (!prompt.trim()) return;
    setReply("");
    setLoading(true);

    const res = await fetch("/api/ask-cb-ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, chapter: currentChapter.name, apiKey }),
    });

    if (!res.body) {
      setReply("Unable to stream response.");
      setLoading(false);
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      setReply((prev) => prev + decoder.decode(value));
    }

    setLoading(false);
  };

  return (
    <main className={`grid min-h-screen grid-cols-1 lg:grid-cols-[300px_1fr] ${teachingMode ? "contrast-150 saturate-125" : ""}`}>
      <aside className="glass-panel m-4 rounded-[2rem] p-4">
        <div className="mb-4 flex items-center gap-2 text-cyan-200">
          <BookOpen className="size-5" />
          <h1 className="font-[family-name:var(--font-orbitron)] text-lg">CB Sir Project</h1>
        </div>

        <label className="mb-3 flex items-center gap-2 rounded-2xl border-2 border-cyan-300/30 px-3 py-2">
          <Search className="size-4 text-cyan-200" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapter..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </label>

        <button
          onClick={() => setTeachingMode((v) => !v)}
          className="mb-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-purple-300/40 bg-purple-400/10 py-2"
        >
          <SunMoon className="size-4" /> Teaching Mode
        </button>

        <div className="max-h-[70vh] space-y-2 overflow-auto pr-1">
          {filtered.map((chapter) => (
            <button
              key={chapter.name}
              onClick={() => setCurrentChapter(chapter)}
              className={`w-full rounded-2xl border-2 px-3 py-2 text-left text-sm transition ${
                currentChapter.name === chapter.name
                  ? "border-cyan-300 bg-cyan-300/20 text-cyan-100"
                  : "border-white/15 bg-white/5 hover:border-purple-300/40"
              }`}
            >
              {chapter.name}
            </button>
          ))}
        </div>
      </aside>

      <section className="space-y-6 p-4 lg:p-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel rounded-[2rem] p-6"
        >
          <h2 className="font-[family-name:var(--font-orbitron)] text-3xl text-cyan-200">{currentChapter.name}</h2>
          <p className="mt-2 text-slate-200">{currentChapter.description}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-panel rounded-[2rem] p-6"
        >
          <h3 className="mb-3 flex items-center gap-2 text-xl text-cyan-200">
            <Calculator className="size-5" /> Formula Vault
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            {currentChapter.formulae.map((formula) => (
              <div key={formula} className="flex items-center justify-between rounded-2xl border-2 border-cyan-300/30 bg-black/20 p-3">
                <code>{formula}</code>
                <button
                  onClick={() => navigator.clipboard.writeText(formula)}
                  className="rounded-xl border border-cyan-300/40 p-2 hover:bg-cyan-300/20"
                  title="Copy formula"
                >
                  <Copy className="size-4" />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        <SimulationComponent mode={currentChapter.simulationMode} />

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-panel rounded-[2rem] p-6"
        >
          <h3 className="mb-3 flex items-center gap-2 text-xl text-cyan-200">
            <Brain className="size-5" /> Ask CB AI (Groq)
          </h3>
          <div className="space-y-3">
            <input
              type="password"
              placeholder="Paste Groq API Key (stored only in-memory)"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full rounded-2xl border-2 border-cyan-300/30 bg-black/20 px-3 py-2 outline-none"
            />
            <textarea
              placeholder={`Ask a question about ${currentChapter.name}...`}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="h-28 w-full rounded-2xl border-2 border-cyan-300/30 bg-black/20 px-3 py-2 outline-none"
            />
            <button
              onClick={askCbAi}
              disabled={loading}
              className="rounded-2xl border-2 border-purple-300/40 bg-purple-400/20 px-4 py-2 disabled:opacity-50"
            >
              {loading ? "Streaming..." : "Ask CB AI"}
            </button>
            <pre className="min-h-20 whitespace-pre-wrap rounded-2xl border-2 border-cyan-300/30 bg-black/30 p-3 text-sm leading-relaxed">
              {reply || "AI response will stream here..."}
            </pre>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel rounded-[2rem] p-6"
        >
          <h3 className="mb-4 text-xl text-cyan-200">Resource Hub</h3>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {resources.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border-2 border-cyan-300/30 bg-black/20 p-4 text-sm hover:border-purple-300/50"
              >
                <p className="font-semibold">{label}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-cyan-200">
                  Explore <ExternalLink className="size-4" />
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
