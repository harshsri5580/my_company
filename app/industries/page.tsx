"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Hotel,
  Factory,
  Truck,
  Landmark,
  ArrowRight,
} from "lucide-react";

const industries = [
  {
    icon: Building2,
    title: "Construction",
    desc: "ERP, Project Management, BOQ, Billing & Site Management.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    desc: "Hospital, Clinic, Pharmacy and Healthcare Management Systems.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    desc: "School, College, LMS and Student Management Solutions.",
  },
  {
    icon: ShoppingBag,
    title: "Retail & eCommerce",
    desc: "Inventory, POS, CRM and Online Commerce Platforms.",
  },
  {
    icon: Hotel,
    title: "Hospitality",
    desc: "Hotel, Restaurant and Booking Management Software.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    desc: "Production, Inventory and Supply Chain ERP Solutions.",
  },
  {
    icon: Truck,
    title: "Logistics",
    desc: "Fleet, Dispatch and Warehouse Management Systems.",
  },
  {
    icon: Landmark,
    title: "Finance",
    desc: "Accounting, CRM, Loan and Financial Management Software.",
  },
];

export default function IndustriesPage() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-white">

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[140px]" />
      </div>

      <section className="mx-auto max-w-7xl px-6 py-24">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
            INDUSTRIES WE SERVE
          </span>

          <h1 className="mt-8 text-5xl font-black md:text-7xl">
            Software Solutions for
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Every Industry
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            We develop custom ERP, CRM, SaaS and AI-powered software for
            businesses across multiple industries.
          </p>

        </motion.div>

      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
                      {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.03 }}
                viewport={{ once: true }}
                transition={{ duration: .5, delay: index * .08 }}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 transition group-hover:bg-cyan-500 group-hover:text-white">
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {industry.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {industry.desc}
                </p>

                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  Discuss Project
                  <ArrowRight size={18} />
                </Link>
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
            Your Industry, Our Expertise
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            Whether you're in Construction, Healthcare, Finance,
            Manufacturing, Education or Retail, CodeVertex builds
            secure, scalable and high-performance software tailored
            to your business.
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