"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Sparkles,
  ShieldCheck,
  Rocket,
  Star,
  CheckCircle2,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b20_1px,transparent_1px),linear-gradient(to_bottom,#1e293b20_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="mx-auto flex min-h-[90vh] max-w-7xl items-center px-6 py-24">

        <div className="grid w-full items-center gap-16 lg:grid-cols-2">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
          >

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              <Sparkles size={16} />
              Premium Software Development Company
            </div>

            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              Build
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
                {" "}Future Ready{" "}
              </span>
              Software.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
              CodeVertex builds modern Software, ERP, CRM, SaaS,
              AI Automation, Mobile Apps and Enterprise Solutions
              for startups and businesses worldwide.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="/contact"
                className="group flex items-center gap-2 rounded-xl bg-cyan-500 px-7 py-4 font-semibold transition hover:bg-cyan-400"
              >
                Start Project
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/services"
                className="rounded-xl border border-white/10 px-7 py-4 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
              >
                View Services
              </Link>

            </div>

            <div className="mt-12 grid grid-cols-2 gap-5">

              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-cyan-400" />
                <span>100% Custom Development</span>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck className="text-cyan-400" />
                <span>Secure Solutions</span>
              </div>

              <div className="flex items-center gap-3">
                <Rocket className="text-cyan-400" />
                <span>Fast Delivery</span>
              </div>

              <div className="flex items-center gap-3">
                <Star className="text-cyan-400" />
                <span>Premium Quality</span>
              </div>

            </div>

          </motion.div>

          {/* Right Side Starts Here */}
          <motion.div
            initial={{ opacity:0, scale:.9 }}
            animate={{ opacity:1, scale:1 }}
            transition={{ duration:.8 }}
            className="relative"
          >


                        <div className="relative mx-auto max-w-lg">

              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-2xl"
              >

                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">
                      CodeVertex Dashboard
                    </p>
                    <h3 className="mt-2 text-2xl font-bold">
                      Enterprise Solutions
                    </h3>
                  </div>

                  <Code2 className="h-12 w-12 text-cyan-400" />
                </div>

                <div className="space-y-5">

                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span>Performance</span>
                      <span>98%</span>
                    </div>

                    <div className="h-2 rounded-full bg-slate-700">
                      <div className="h-2 w-[98%] rounded-full bg-cyan-400"></div>
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span>Security</span>
                      <span>100%</span>
                    </div>

                    <div className="h-2 rounded-full bg-slate-700">
                      <div className="h-2 w-full rounded-full bg-emerald-400"></div>
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span>Scalability</span>
                      <span>95%</span>
                    </div>

                    <div className="h-2 rounded-full bg-slate-700">
                      <div className="h-2 w-[95%] rounded-full bg-indigo-400"></div>
                    </div>
                  </div>

                </div>

                <div className="mt-8 grid grid-cols-3 gap-4">

                  <div className="rounded-2xl bg-slate-900 p-4 text-center">
                    <h4 className="text-2xl font-bold text-cyan-400">
                      50+
                    </h4>
                    <p className="mt-1 text-xs text-slate-400">
                      Projects
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-900 p-4 text-center">
                    <h4 className="text-2xl font-bold text-cyan-400">
                      20+
                    </h4>
                    <p className="mt-1 text-xs text-slate-400">
                      Clients
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-900 p-4 text-center">
                    <h4 className="text-2xl font-bold text-cyan-400">
                      24/7
                    </h4>
                    <p className="mt-1 text-xs text-slate-400">
                      Support
                    </p>
                  </div>

                </div>

              </motion.div>

              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -left-10 top-10 rounded-2xl border border-cyan-400/30 bg-slate-900/80 px-5 py-4 backdrop-blur"
              >
                <p className="text-sm text-slate-400">
                  AI Automation
                </p>

                <h4 className="mt-1 text-xl font-bold text-cyan-400">
                  Active
                </h4>
              </motion.div>

              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -right-8 bottom-8 rounded-2xl border border-cyan-400/30 bg-slate-900/80 px-5 py-4 backdrop-blur"
              >
                <p className="text-sm text-slate-400">
                  Success Rate
                </p>

                <h4 className="mt-1 text-xl font-bold text-emerald-400">
                  99%
                </h4>
              </motion.div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}