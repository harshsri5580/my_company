"use client";

import { motion } from "framer-motion";
import {
  TriangleAlert,
  ShieldAlert,
  Scale,
  Info,
} from "lucide-react";

export default function DisclaimerPage() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-white">

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[140px]" />
      </div>

      <section className="mx-auto max-w-5xl px-6 py-24">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="text-center"
        >
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400">
            <TriangleAlert size={40} />
          </div>

          <h1 className="mt-8 text-5xl font-black md:text-7xl">
            Disclaimer
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            This Disclaimer explains the limitations of liability,
            accuracy of information and acceptable use of the
            CodeVertex website and services.
          </p>

        </motion.div>

      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-6 pb-24">

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <Info className="text-cyan-400" size={34} />

            <h2 className="text-3xl font-bold">
              General Information
            </h2>
          </div>

          <p className="leading-8 text-slate-400">
            The information available on this website is provided for
            general informational purposes only. While we strive to keep
            all information accurate and up to date, we make no warranties
            regarding its completeness, reliability or accuracy.
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <ShieldAlert className="text-cyan-400" size={34} />

            <h2 className="text-3xl font-bold">
              No Professional Advice
            </h2>
          </div>

          <p className="leading-8 text-slate-400">
            Content published on this website should not be considered
            legal, financial, business or professional advice. Please
            consult qualified professionals before making decisions.
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <Scale className="text-cyan-400" size={34} />

            <h2 className="text-3xl font-bold">
              Limitation of Liability
            </h2>
          </div>

          <p className="leading-8 text-slate-400">
            CodeVertex shall not be liable for any direct, indirect,
            incidental or consequential damages arising from the use of
            this website, its content or any related services.
          </p>

        </motion.div>
                {/* External Links */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            External Links
          </h2>

          <p className="leading-8 text-slate-400">
            Our website may contain links to third-party websites for your
            convenience. CodeVertex is not responsible for the content,
            accuracy, security or privacy practices of any external website.
          </p>
        </motion.div>

        {/* Service Availability */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Service Availability
          </h2>

          <p className="leading-8 text-slate-400">
            We strive to keep our website and services available at all times.
            However, uninterrupted availability cannot be guaranteed due to
            maintenance, technical issues or circumstances beyond our control.
          </p>
        </motion.div>

        {/* Policy Updates */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Disclaimer Updates
          </h2>

          <p className="leading-8 text-slate-400">
            CodeVertex reserves the right to modify this Disclaimer at any
            time. Updates will be published on this page and become effective
            immediately upon publication.
          </p>
        </motion.div>

        {/* Contact */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-500/10 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Contact Us
          </h2>

          <p className="leading-8 text-slate-300">
            If you have any questions regarding this Disclaimer, please contact us.
          </p>

          <div className="mt-6 space-y-2 text-slate-300">
            <p>Email: hello@codevertex.site</p>
            <p>Website: https://codevertex.site</p>
          </div>
        </motion.div>

      </section>

    </main>
  );
}