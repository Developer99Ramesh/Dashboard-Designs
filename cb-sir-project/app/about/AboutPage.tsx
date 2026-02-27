"use client";

import { motion } from "framer-motion";
import { Github, Instagram, Linkedin } from "lucide-react";

const SocialSet = () => (
  <div className="mt-4 flex gap-3 text-cyan-200">
    <a href="#" aria-label="GitHub" className="rounded-xl border-2 border-cyan-300/40 p-2 hover:bg-cyan-300/20"><Github className="size-4" /></a>
    <a href="#" aria-label="LinkedIn" className="rounded-xl border-2 border-cyan-300/40 p-2 hover:bg-cyan-300/20"><Linkedin className="size-4" /></a>
    <a href="#" aria-label="Instagram" className="rounded-xl border-2 border-cyan-300/40 p-2 hover:bg-cyan-300/20"><Instagram className="size-4" /></a>
  </div>
);

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-6 p-6">
      <h1 className="text-center font-[family-name:var(--font-orbitron)] text-4xl text-cyan-200">The Development Team</h1>

      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-[2rem] p-8"
      >
        <p className="text-sm uppercase text-cyan-300">Project Lead (Head)</p>
        <h2 className="mt-2 text-3xl font-bold">[Your Name]</h2>
        <p className="mt-2 text-slate-200">Architected and coordinated this futuristic NEB physics platform.</p>
        <SocialSet />
      </motion.section>

      <section className="grid gap-4 md:grid-cols-2">
        {["[Friend 1 Name]", "[Friend 2 Name]"].map((name) => (
          <div key={name} className="glass-panel rounded-[2rem] p-6">
            <p className="text-sm uppercase text-purple-200">Developer</p>
            <h3 className="mt-2 text-2xl font-semibold">{name}</h3>
            <p className="mt-2 text-slate-200">Built UI modules, simulations, and testing workflows.</p>
            <SocialSet />
          </div>
        ))}
      </section>

      <section className="rounded-[2rem] border-2 border-fuchsia-300/50 bg-fuchsia-400/10 p-6">
        <p className="text-sm uppercase text-fuchsia-200">Project Mentor</p>
        <h3 className="mt-2 text-3xl font-bold text-fuchsia-100">CB Sir</h3>
        <p className="mt-2 text-fuchsia-50/90">Special thanks for guiding this project and inspiring practical physics learning.</p>
      </section>
    </main>
  );
}
