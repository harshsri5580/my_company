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
    desc: "Complete construction ERP with Project Management, BOQ, Inventory, Payroll, Billing, Vendors and Reports.",
    tech: ["Next.js", "TypeScript", "Prisma", "MySQL"],
    demo: "https://erp-system-rouge-nine.vercel.app/",
  },
{
  icon: Smartphone,
  title: "Field Service Management",
  category: "Mobile SaaS",
  desc: "Field Service Management Software for Plumbers, Electricians, HVAC, invoicing, CRM and technician management.",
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
    desc: "Advanced visitor intelligence platform with Bot Detection, VPN Detection, Risk Analysis and Traffic Quality.",
    tech: ["Next.js", "AI", "Analytics", "Security"],
    demo: "https://trafficintelai.com",
  },
];

export default function Portfolio() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24">

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity:0,y:40 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          transition={{ duration:.6 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
            OUR PORTFOLIO
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Featured
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Projects
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Explore some of our enterprise software, AI platforms,
            CRM and ERP solutions built for businesses worldwide.
          </p>

        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
                      {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
              >
                <div className="flex h-52 items-center justify-center bg-gradient-to-br from-cyan-500/20 via-slate-900 to-blue-500/20">
                  <Icon size={70} className="text-cyan-400" />
                </div>

                <div className="p-8">
                  <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
                    {project.category}
                  </span>

                  <h3 className="mt-5 text-2xl font-bold text-white">
                    {project.title}
                  </h3>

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

                  <div className="mt-8 flex gap-4">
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
                 
                  </div>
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
            Have a Project in Mind?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Let's build your next Software, ERP, CRM, SaaS or AI platform with
            modern technologies and scalable architecture.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-white transition hover:bg-cyan-400"
          >
            Start Your Project
            <ArrowRight size={20} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}