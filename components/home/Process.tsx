"use client";

import { motion } from "framer-motion";
import {
  Search,
  Lightbulb,
  PenTool,
  Code2,
  Bug,
  Rocket,
} from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Requirement Analysis",
    desc: "Understanding your business goals and project requirements.",
  },
  {
    icon: Lightbulb,
    title: "Planning",
    desc: "Creating architecture, roadmap and technology stack.",
  },
  {
    icon: PenTool,
    title: "UI / UX Design",
    desc: "Modern, responsive and user-friendly interface design.",
  },
  {
    icon: Code2,
    title: "Development",
    desc: "Building scalable, secure and high-performance applications.",
  },
  {
    icon: Bug,
    title: "Testing",
    desc: "Quality assurance, security testing and performance optimization.",
  },
  {
    icon: Rocket,
    title: "Deployment",
    desc: "Launch, monitoring and long-term maintenance support.",
  },
];

export default function Process() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24">

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
            OUR PROCESS
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            From
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Idea to Launch
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            We follow a proven development process that ensures quality,
            security and successful project delivery.
          </p>

        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                      {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >
                <div className="absolute right-6 top-6 text-5xl font-black text-white/5">
                  0{index + 1}
                </div>

                <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10" />

                <div className="relative">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 transition group-hover:bg-cyan-500 group-hover:text-white">
                    <Icon size={30} />
                  </div>

                  <h3 className="mb-4 text-2xl font-bold text-white">
                    {step.title}
                  </h3>

                  <p className="leading-7 text-slate-400">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-500/10 p-10 text-center"
        >
          <h3 className="text-3xl font-bold text-white">
            Let's Turn Your Idea into Reality
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            From planning to deployment, CodeVertex delivers secure, scalable,
            and high-performance software tailored to your business.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-flex rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-white transition hover:bg-cyan-400"
          >
            Start Your Project
          </a>
        </motion.div>

      </div>
    </section>
  );
}