"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  PhoneCall,
  Mail,
} from "lucide-react";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24">

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/20 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, scale: .95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="overflow-hidden rounded-[40px] border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-blue-500/10 p-12 text-center backdrop-blur-xl"
        >

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400">
            <Sparkles size={38} />
          </div>

          <h2 className="mt-8 text-4xl font-black text-white md:text-6xl">
            Ready to Build
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Your Next Project?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            Whether you need a Custom Software, ERP, CRM, SaaS Platform,
            AI Automation, Mobile App or Enterprise Solution,
            CodeVertex is ready to turn your idea into reality.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-white transition hover:bg-cyan-400"
            >
              Start Your Project
              <ArrowRight size={20} />
            </Link>

            <a
              href="mailto:hello@codevertex.site"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-8 py-4 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              <Mail size={20} />
              Email Us
            </a>

          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-3xl font-bold text-cyan-400">
                50+
              </h3>
              <p className="mt-2 text-slate-400">
                Successful Projects
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-3xl font-bold text-cyan-400">
                20+
              </h3>
              <p className="mt-2 text-slate-400">
                Happy Clients
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex justify-center">
                <PhoneCall className="text-cyan-400" size={34} />
              </div>

              <p className="mt-3 font-semibold text-white">
                Free Consultation
              </p>

              <p className="mt-2 text-slate-400">
                Let's discuss your idea today.
              </p>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}