"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Rocket,
  Code2,
  Cpu,
  Clock3,
  Headset,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Secure Development",
    desc: "Enterprise-grade security with modern best practices and scalable architecture.",
  },
  {
    icon: Rocket,
    title: "Fast Delivery",
    desc: "Agile development process to launch your product quickly without compromising quality.",
  },
  {
    icon: Code2,
    title: "Clean Code",
    desc: "Maintainable, reusable and production-ready code following industry standards.",
  },
  {
    icon: Cpu,
    title: "Latest Technologies",
    desc: "Next.js, React, AI, Cloud, Mobile and Enterprise software solutions.",
  },
  {
    icon: Clock3,
    title: "On-Time Delivery",
    desc: "Transparent workflow with milestone-based project execution.",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    desc: "Dedicated support and long-term maintenance for your business.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24">

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute right-0 bottom-10 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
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
            WHY CHOOSE CODEVERTEX
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            We Build
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Powerful Digital Solutions
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            We help startups, enterprises and businesses transform ideas into
            secure, scalable and high-performance software products.
          </p>

        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                      {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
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
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all"
              >
                <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10" />

                <div className="relative">

                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition">
                    <Icon size={30} />
                  </div>

                  <h3 className="mb-4 text-2xl font-bold text-white">
                    {feature.title}
                  </h3>

                  <p className="leading-7 text-slate-400">
                    {feature.desc}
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
            Ready to Build Your Next Project?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            From custom software to AI automation, ERP, CRM and SaaS products,
            CodeVertex delivers scalable, secure and high-performance solutions
            tailored to your business.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-flex rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-white transition hover:bg-cyan-400"
          >
            Get Free Consultation
          </a>
        </motion.div>

      </div>
    </section>
  );
}