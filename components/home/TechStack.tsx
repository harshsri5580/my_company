"use client";

import { motion } from "framer-motion";
import {
  Atom,
  Code2,
  Database,
  Cloud,
  Cpu,
  Shield,
  Smartphone,
  Globe,
} from "lucide-react";

const tech = [
  { icon: Atom, name: "React" },
  { icon: Code2, name: "Next.js" },
  { icon: Shield, name: "TypeScript" },
  { icon: Globe, name: "JavaScript" },

  { icon: Database, name: "MySQL" },
  { icon: Database, name: "PostgreSQL" },
  { icon: Database, name: "MongoDB" },
  { icon: Database, name: "Prisma ORM" },

  { icon: Cloud, name: "Cloudflare" },
  { icon: Cloud, name: "AWS" },
  { icon: Cloud, name: "Vercel" },
  { icon: Cloud, name: "Docker" },

  { icon: Cpu, name: "Python" },
  { icon: Cpu, name: "FastAPI" },
  { icon: Cpu, name: "OpenAI" },
  { icon: Cpu, name: "AI Automation" },

  { icon: Smartphone, name: "React Native" },
  { icon: Smartphone, name: "Flutter" },
  { icon: Smartphone, name: "Electron.js" },

  { icon: Globe, name: "REST API" },

  { icon: Code2, name: "Node.js" },
  { icon: Code2, name: "Express.js" },

  { icon: Shield, name: "Tailwind CSS" },
  { icon: Shield, name: "Git & GitHub" },
];

export default function TechStack() {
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
          className="mb-16 text-center"
        >
          <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
            TECHNOLOGY STACK
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Modern
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Technologies
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            We use the latest technologies to build fast, secure and scalable software solutions.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {tech.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.05 }}
                transition={{ duration: .4, delay: index * .08 }}
                viewport={{ once: true }}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 transition group-hover:bg-cyan-500 group-hover:text-white">
                  <Icon size={32} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-white">
                  {item.name}
                </h3>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}