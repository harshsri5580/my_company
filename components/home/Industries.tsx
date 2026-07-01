"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  Hospital,
  GraduationCap,
  Factory,
  Landmark,
  ShoppingBag,
  Hotel,
  Truck,
  Wrench,
  Home,
  Briefcase,
  ArrowRight,
   Dumbbell,
  Scissors,
  Zap,
} from "lucide-react";

const industries = [
  {
    icon: Building2,
    title: "Construction",
    desc: "ERP, Project Management & Site Monitoring Software.",
  },
  {
    icon: Hospital,
    title: "Healthcare",
    desc: "Hospital, Clinic & Medical Management Solutions.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    desc: "School, College & Learning Management Systems.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    desc: "Production, Inventory & Supply Chain Solutions.",
  },
  {
    icon: Landmark,
    title: "Finance",
    desc: "FinTech, Accounting & Secure Banking Software.",
  },
  {
    icon: ShoppingBag,
    title: "Retail",
    desc: "POS, Inventory & eCommerce Solutions.",
  },
  {
    icon: Hotel,
    title: "Hospitality",
    desc: "Hotel, Restaurant & Booking Systems.",
  },
  {
    icon: Truck,
    title: "Logistics",
    desc: "Fleet, Delivery & Warehouse Management.",
  },
  {
    icon: Wrench,
    title: "Home Services",
    desc: "Plumbing, HVAC, Electrical & Cleaning CRM.",
  },
  {
    icon: Home,
    title: "Real Estate",
    desc: "Property Management & CRM Platforms.",
  },
  {
    icon: Briefcase,
    title: "Enterprise",
    desc: "Business Automation & Digital Transformation.",
  },
  {
  icon: Dumbbell,
  title: "Fitness & Gym",
  desc: "Gym Management, Membership, Trainer & Billing Software.",
},
{
  icon: Scissors,
  title: "Salon & Spa",
  desc: "Appointment Booking, POS, CRM & Staff Management.",
},
{
  icon: Zap,
  title: "Energy & Utilities",
  desc: "Energy Management, Monitoring & Utility Automation Systems.",
},
];

export default function Industries() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24">

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute right-0 bottom-10 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
            INDUSTRIES WE SERVE
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Software Solutions for
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Every Industry
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            We build scalable, secure and modern software solutions tailored
            for startups, SMBs and enterprise businesses across multiple industries.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                      {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <motion.div
                key={industry.title}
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
                <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10" />

                <div className="relative">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 transition group-hover:bg-cyan-500 group-hover:text-white">
                    <Icon size={30} />
                  </div>

                  <h3 className="mb-4 text-2xl font-bold text-white">
                    {industry.title}
                  </h3>

                  <p className="leading-7 text-slate-400">
                    {industry.desc}
                  </p>

                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-cyan-300"
                  >
                    Discuss Your Project
                    <ArrowRight size={18} />
                  </Link>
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
            Build Industry-Specific Software That Scales
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            From Construction ERP and Healthcare Systems to Retail POS,
            Logistics Platforms, AI Automation and Enterprise Software,
            CodeVertex delivers secure, scalable and future-ready digital
            solutions.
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