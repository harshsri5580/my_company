"use client";

import { motion } from "framer-motion";
import {
  Cookie,
  ShieldCheck,
  Settings,
  Database,
} from "lucide-react";

export default function CookiePolicyPage() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />
      </div>

      {/* Hero */}

      <section className="mx-auto max-w-5xl px-6 py-24">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="text-center"
        >

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400">
            <Cookie size={40} />
          </div>

          <h1 className="mt-8 text-5xl font-black md:text-7xl">
            Cookie
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Policy
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            This Cookie Policy explains how CodeVertex uses cookies and similar
            technologies to improve your browsing experience and website
            performance.
          </p>

        </motion.div>

      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-6 pb-24">

        {/* What Are Cookies */}

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <Cookie className="text-cyan-400" size={34} />

            <h2 className="text-3xl font-bold">
              What Are Cookies?
            </h2>
          </div>

          <p className="leading-8 text-slate-400">
            Cookies are small text files stored on your device when you visit
            our website. They help remember preferences, improve website
            performance, enhance security and provide a better browsing
            experience.
          </p>

        </motion.div>

        {/* Types */}

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <Database className="text-cyan-400" size={34} />

            <h2 className="text-3xl font-bold">
              Types of Cookies We Use
            </h2>
          </div>

          <ul className="list-disc space-y-4 pl-6 leading-8 text-slate-400">
            <li>Essential cookies required for website functionality.</li>
            <li>Performance cookies for analytics and improvements.</li>
            <li>Security cookies to protect against abuse and fraud.</li>
            <li>Preference cookies to remember user settings.</li>
          </ul>

        </motion.div>

        {/* How We Use */}

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <Settings className="text-cyan-400" size={34} />

            <h2 className="text-3xl font-bold">
              How We Use Cookies
            </h2>
          </div>

          <ul className="list-disc space-y-4 pl-6 leading-8 text-slate-400">
            <li>Improve website speed and performance.</li>
            <li>Remember user preferences and settings.</li>
            <li>Analyze website traffic and visitor behavior.</li>
            <li>Enhance website security and reliability.</li>
            <li>Provide a better user experience across devices.</li>
          </ul>

        </motion.div>
                {/* Managing Cookies */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <ShieldCheck className="text-cyan-400" size={34} />

            <h2 className="text-3xl font-bold">
              Managing Cookies
            </h2>
          </div>

          <p className="leading-8 text-slate-400">
            You can manage, disable or delete cookies anytime through your web
            browser settings. Please note that disabling certain cookies may
            affect the functionality and performance of this website.
          </p>

        </motion.div>

        {/* Third Party */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Third-Party Cookies
          </h2>

          <p className="leading-8 text-slate-400">
            We may use trusted third-party services such as analytics,
            performance monitoring and security providers. These services may
            place cookies according to their own privacy policies.
          </p>

        </motion.div>

        {/* Updates */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Policy Updates
          </h2>

          <p className="leading-8 text-slate-400">
            We may update this Cookie Policy from time to time. Any changes
            will be published on this page with the latest revision date.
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
            If you have any questions regarding this Cookie Policy,
            please contact us.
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