"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  Server,
  EyeOff,
} from "lucide-react";

export default function SecurityPolicyPage() {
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
            <ShieldCheck size={40} />
          </div>

          <h1 className="mt-8 text-5xl font-black md:text-7xl">
            Security
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Policy
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            CodeVertex is committed to protecting client information,
            software systems and infrastructure using industry best
            security practices.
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
            <Lock className="text-cyan-400" size={34} />
            <h2 className="text-3xl font-bold">
              Data Protection
            </h2>
          </div>

          <p className="leading-8 text-slate-400">
            We protect customer information using secure infrastructure,
            encrypted communication, controlled access and industry-standard
            security practices.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <Server className="text-cyan-400" size={34} />
            <h2 className="text-3xl font-bold">
              Infrastructure Security
            </h2>
          </div>

          <ul className="list-disc space-y-4 pl-6 leading-8 text-slate-400">
            <li>HTTPS encryption.</li>
            <li>Secure cloud hosting.</li>
            <li>Regular software updates.</li>
            <li>Firewall and access control.</li>
            <li>Routine backups.</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <EyeOff className="text-cyan-400" size={34} />
            <h2 className="text-3xl font-bold">
              Access Control
            </h2>
          </div>

          <p className="leading-8 text-slate-400">
            Access to sensitive systems and client information is restricted
            only to authorized personnel following the principle of least
            privilege.
          </p>
        </motion.div>
                <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Security Incident Response
          </h2>

          <p className="leading-8 text-slate-400">
            If a security incident is identified, we investigate promptly,
            contain the issue, assess its impact and take corrective actions
            to minimize risk and restore normal operations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Responsible Disclosure
          </h2>

          <p className="leading-8 text-slate-400">
            If you discover a security vulnerability on our website or in our
            products, please report it responsibly. We appreciate responsible
            disclosure and will investigate all valid reports.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Security Best Practices
          </h2>

          <ul className="list-disc space-y-3 pl-6 leading-8 text-slate-400">
            <li>Strong authentication and password policies.</li>
            <li>Regular software updates and security patches.</li>
            <li>Encrypted communication using HTTPS.</li>
            <li>Continuous monitoring and backup procedures.</li>
            <li>Periodic security reviews and testing.</li>
          </ul>
        </motion.div>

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
            This Security Policy may be updated periodically to reflect new
            security practices, technologies and legal requirements. The latest
            version will always be available on this page.
          </p>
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
            If you have any questions about this Security Policy or wish to
            report a security issue, please contact us.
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