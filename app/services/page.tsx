"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code2,
  Building2,
  Database,
  BrainCircuit,
  Globe,
  Smartphone,
  Monitor,
  Palette,
  Blocks,
Cloud,
Megaphone,
Server,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    desc: "Scalable, secure and high-performance software tailored to your business needs.",
  },
  {
    icon: Building2,
    title: "ERP Development",
    desc: "Complete ERP systems for construction, healthcare, retail and enterprise businesses.",
  },
  {
    icon: Database,
    title: "CRM Development",
    desc: "Manage customers, leads, invoices, sales and support from one platform.",
  },
  {
    icon: BrainCircuit,
    title: "AI Automation",
    desc: "AI chatbots, workflow automation and intelligent business solutions.",
  },
  {
    icon: Globe,
    title: "Web Development",
    desc: "Modern SEO optimized websites built with Next.js and the latest technologies.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Android & iOS applications with premium UI and excellent performance.",
  },
  {
    icon: Monitor,
    title: "Desktop Applications",
    desc: "Powerful Windows desktop software for business automation.",
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    desc: "Beautiful user experiences with modern responsive interfaces.",
  },
  {
  icon: Blocks,
  title: "SaaS Development",
  desc: "Cloud-based SaaS applications built for scalability and recurring business growth.",
},
{
  icon: Cloud,
  title: "Cloud Solutions",
  desc: "Cloud deployment, hosting, DevOps, infrastructure and Cloudflare optimization.",
},
{
  icon: Server,
  title: "Database Solutions",
  desc: "MySQL, PostgreSQL, MongoDB, Redis and secure database architecture.",
},
{
  icon: Megaphone,
  title: "Digital Marketing",
  desc: "SEO, Google Ads, Meta Ads, Social Media Marketing and Lead Generation.",
},
];

export default function ServicesPage() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-white">

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />
      </div>

      {/* Hero */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <motion.div
          initial={{ opacity:0,y:40 }}
          animate={{ opacity:1,y:0 }}
          transition={{ duration:.6 }}
          className="mx-auto max-w-4xl text-center"
        >

          <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
            OUR SERVICES
          </span>

          <h1 className="mt-8 text-5xl font-black md:text-7xl">
            Premium
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Software Services
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            We build Custom Software, ERP, CRM, SaaS Platforms, AI Automation, Web Applications, Mobile Apps, Cloud Solutions and Digital Marketing services for businesses worldwide.
          </p>

        </motion.div>

      </section>

      {/* Services */}

      <section className="mx-auto max-w-7xl px-6 pb-24">

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
                      {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.03 }}
                viewport={{ once: true }}
                transition={{ duration: .5, delay: index * .08 }}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_0_35px_rgba(6,182,212,0.18)]"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 transition group-hover:bg-cyan-500 group-hover:text-white">
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {service.desc}
                </p>

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-cyan-300"
                  >
                    Get Started
                    <ArrowRight size={18} />
                  </Link>
                </div>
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
          <h2 className="text-4xl font-black">
          Ready to Transform Your Business?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
           From software development and AI automation to Digital Marketing and Cloud Solutions, CodeVertex helps businesses build, automate and grow faster.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-white transition hover:bg-cyan-400"
          >
            Contact Us
            <ArrowRight size={20} />
          </Link>
        </motion.div>

      </section>

    </main>
  );
}