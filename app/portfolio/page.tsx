"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  Wrench,
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  Smartphone,
} from "lucide-react";

const projects = [
  {
    icon: Building2,
    title: "Construction ERP",
    category: "Enterprise ERP",
    desc: "Complete Construction ERP including Projects, BOQ, Inventory, Billing, Payroll, Vendors and Reports.",
    tech: ["Next.js", "TypeScript", "Prisma", "MySQL"],
    demo: "https://erp-system-rouge-nine.vercel.app/",
  },
  {
  icon: Smartphone,
  title: "Field Service Management",
  category: "Mobile SaaS",
  desc: "Field Service Management Software for Plumbers, Electricians, HVAC, Cleaning and Home Service Businesses with scheduling, dispatching, invoicing, CRM and technician management.",
  tech: [
    "Flutter",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Cloudflare",
  ],
  comingSoon: true,
  demo: "#",
},
  {
    icon: ShieldCheck,
    title: "TrafficIntelAI",
    category: "AI SaaS",
    desc: "AI-powered visitor intelligence, bot detection, VPN detection and traffic quality monitoring.",
    tech: ["AI", "Analytics", "Security", "Cloudflare"],
    demo: "https://trafficintelai.com",
  },
];

export default function PortfolioPage() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-white">

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[140px]" />
      </div>

      <section className="mx-auto max-w-7xl px-6 py-24">

        <motion.div
          initial={{ opacity:0,y:40 }}
          animate={{ opacity:1,y:0 }}
          transition={{ duration:.6 }}
          className="mx-auto max-w-4xl text-center"
        >

          <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
            OUR PORTFOLIO
          </span>

          <h1 className="mt-8 text-5xl font-black md:text-7xl">
            Featured
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Projects
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            Explore some of our custom software, ERP, CRM and AI solutions
            built for startups and enterprise businesses.
          </p>

        </motion.div>

      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">

        <div className="grid gap-8 lg:grid-cols-3">
                      {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ duration: .5, delay: index * .08 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 transition group-hover:bg-cyan-500 group-hover:text-white">
                  <Icon size={30} />
                </div>

                <span className="mt-6 inline-block rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-1 text-xs font-semibold text-cyan-300">
                  {project.category}
                </span>

                <h2 className="mt-5 text-2xl font-bold text-white">
                  {project.title}
                </h2>

                <p className="mt-4 leading-7 text-slate-400">
                  {project.desc}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-slate-900 px-3 py-1 text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

               {project.comingSoon ? (
  <button
    disabled
    className="mt-8 inline-flex cursor-not-allowed items-center gap-2 rounded-xl bg-slate-700 px-5 py-3 font-semibold text-slate-300"
  >
    Coming Soon
  </button>
) : (
  <Link
    href={project.demo}
    target="_blank"
    className="mt-8 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-white transition hover:bg-cyan-400"
  >
    Live Demo
    <ExternalLink size={18} />
  </Link>
)}
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="mt-20 rounded-[36px] border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-500/10 p-12 text-center"
        >
          <h2 className="text-4xl font-black text-white">
            Have a Project in Mind?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            We build modern ERP, CRM, SaaS platforms, AI solutions,
            websites and mobile applications tailored to your business.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-white transition hover:bg-cyan-400"
          >
            Start Your Project
            <ArrowRight size={20} />
          </Link>
        </motion.div>

      </section>

    </main>
  );
}