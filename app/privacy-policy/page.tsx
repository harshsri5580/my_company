"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  Database,
  Eye,
} from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-white">

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />
      </div>

      <section className="mx-auto max-w-5xl px-6 py-24">

        <motion.div
          initial={{ opacity:0,y:40 }}
          animate={{ opacity:1,y:0 }}
          transition={{ duration:.6 }}
          className="text-center"
        >

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400">
            <Shield size={40}/>
          </div>

          <h1 className="mt-8 text-5xl font-black md:text-7xl">
            Privacy
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Policy
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            Your privacy is important to us. This Privacy Policy explains
            how CodeVertex collects, uses and protects your information.
          </p>

        </motion.div>

      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-6 pb-24">

        <motion.div
          initial={{opacity:0,y:30}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <Lock className="text-cyan-400" size={34}/>
            <h2 className="text-3xl font-bold">
              Information We Collect
            </h2>
          </div>

          <p className="leading-8 text-slate-400">
            We may collect your name, email address, phone number,
            company details and any information you voluntarily submit
            through our website or while communicating with us.
          </p>
        </motion.div>

        <motion.div
          initial={{opacity:0,y:30}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <Database className="text-cyan-400" size={34}/>
            <h2 className="text-3xl font-bold">
              How We Use Your Information
            </h2>
          </div>

          <ul className="list-disc space-y-3 pl-6 leading-8 text-slate-400">
            <li>Provide software development services.</li>
            <li>Respond to your inquiries.</li>
            <li>Improve our website and services.</li>
            <li>Project communication and support.</li>
            <li>Security and fraud prevention.</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{opacity:0,y:30}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <Eye className="text-cyan-400" size={34}/>
            <h2 className="text-3xl font-bold">
              Information Sharing
            </h2>
          </div>

          <p className="leading-8 text-slate-400">
            We do not sell or rent your personal information.
            Information may only be shared when required by law or
            with trusted service providers involved in delivering our services.
          </p>
        </motion.div>

                <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Cookies
          </h2>

          <p className="leading-8 text-slate-400">
            Our website may use cookies to improve user experience,
            analyze website traffic and remember your preferences.
            You can disable cookies through your browser settings.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Data Security
          </h2>

          <p className="leading-8 text-slate-400">
            We implement appropriate technical and organizational security
            measures to protect your personal information against unauthorized
            access, disclosure or misuse.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Third-Party Services
          </h2>

          <p className="leading-8 text-slate-400">
            Our website may contain links to third-party websites and services.
            We are not responsible for their privacy practices or content.
            Please review their privacy policies before sharing information.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Your Rights
          </h2>

          <ul className="list-disc space-y-3 pl-6 leading-8 text-slate-400">
            <li>Request access to your personal information.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion of your data where applicable.</li>
            <li>Contact us regarding privacy concerns.</li>
          </ul>
        </motion.div>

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
            If you have any questions about this Privacy Policy,
            please contact us:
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