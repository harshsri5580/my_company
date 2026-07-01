"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  BrainCircuit,
  Globe,
  Smartphone,
  Monitor,
  LayoutDashboard,
  Megaphone,
  Users,
  Blocks,
  Palette,
  ArrowRight,
  Cloud,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Custom Software",
    desc: "Scalable business software built for your workflow.",
  },
  {
    icon: LayoutDashboard,
    title: "ERP Development",
    desc: "Complete ERP systems for modern businesses.",
  },
  {
    icon: Users,
    title: "CRM Development",
    desc: "Customer management solutions that increase productivity.",
  },
  {
    icon: Blocks,
    title: "SaaS Development",
    desc: "Cloud-based SaaS products with modern architecture.",
  },
  {
    icon: BrainCircuit,
    title: "AI Automation",
    desc: "Automate repetitive business processes using AI.",
  },
  {
    icon: Globe,
    title: "Web Development",
    desc: "Fast, SEO optimized and responsive websites.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    desc: "Android & iOS applications with premium UI.",
  },
  {
    icon: Monitor,
    title: "Desktop Apps",
    desc: "Windows desktop software for business operations.",
  },
  {
    icon: Database,
    title: "Database Solutions",
    desc: "Secure and optimized database architecture.",
  },
  {
  icon: Megaphone,
  title: "Digital Marketing",
  desc: "SEO, Google Ads, Meta Ads, Social Media & Lead Generation.",
},
{
  icon: Palette,
  title: "UI/UX Design",
  desc: "Modern, responsive and user-focused interface design.",
},
{
  icon: Cloud,
  title: "Cloud Solutions",
  desc: "Scalable cloud infrastructure and deployment strategies.",
},
];

export default function Services() {
  return (
    <section className="relative bg-slate-950 py-24 overflow-hidden">

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity:0, y:40 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ duration:.6 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
            OUR SERVICES
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Premium
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Software Solutions
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            We design and develop secure, scalable and high-performance
            software products for startups and enterprises.
          </p>

        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                      {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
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
                    {service.title}
                  </h3>

                  <p className="leading-7 text-slate-400">
                    {service.desc}
                  </p>

                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 text-cyan-400 font-semibold hover:text-cyan-300"
                  >
                    Learn More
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
            Need Software or Digital Marketing Services?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            From Custom Software and AI Automation to Digital Marketing, SEO and Mobile Apps, we help businesses build, automate and grow.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-white transition hover:bg-cyan-400"
          >
            Get Free Consultation
            <ArrowRight size={20} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}