"use client";

import { motion } from "framer-motion";
import {
  FileText,
  ShieldCheck,
  Briefcase,
  UserCheck,
} from "lucide-react";

export default function TermsPage() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[140px]" />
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
            <FileText size={40} />
          </div>

          <h1 className="mt-8 text-5xl font-black md:text-7xl">
            Terms &
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Conditions
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            These Terms & Conditions govern your use of CodeVertex services,
            website and software solutions. By accessing our website,
            you agree to these terms.
          </p>

        </motion.div>

      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-6 pb-24">

        {/* Introduction */}

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <ShieldCheck className="text-cyan-400" size={34} />
            <h2 className="text-3xl font-bold">
              Acceptance of Terms
            </h2>
          </div>

          <p className="leading-8 text-slate-400">
            By accessing or using CodeVertex, you acknowledge that you have
            read, understood and agreed to these Terms & Conditions.
            If you do not agree, please discontinue use of our services.
          </p>
        </motion.div>

        {/* Services */}

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <Briefcase className="text-cyan-400" size={34} />
            <h2 className="text-3xl font-bold">
              Our Services
            </h2>
          </div>

          <ul className="space-y-4 text-slate-400 leading-8 list-disc pl-6">
            <li>Custom Software Development</li>
            <li>ERP & CRM Development</li>
            <li>SaaS Development</li>
            <li>AI Automation Solutions</li>
            <li>Website & Mobile App Development</li>
            <li>Desktop Applications</li>
            <li>Software Maintenance & Support</li>
          </ul>
        </motion.div>

        {/* User Responsibilities */}

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <UserCheck className="text-cyan-400" size={34} />
            <h2 className="text-3xl font-bold">
              User Responsibilities
            </h2>
          </div>

          <ul className="space-y-4 text-slate-400 leading-8 list-disc pl-6">
            <li>Provide accurate information when communicating with us.</li>
            <li>Do not misuse or attempt to compromise our systems.</li>
            <li>Do not copy, distribute or resell our intellectual property without permission.</li>
            <li>Use our services only for lawful purposes.</li>
            <li>Respect all applicable local and international laws.</li>
          </ul>
        </motion.div>

                {/* Payments */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Payments
          </h2>

          <p className="leading-8 text-slate-400">
            Payment terms are agreed upon before project commencement.
            Delayed payments may result in suspension of ongoing work until
            outstanding dues are cleared.
          </p>
        </motion.div>

        {/* Intellectual Property */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Intellectual Property
          </h2>

          <p className="leading-8 text-slate-400">
            All source code, designs, branding and content remain the property
            of CodeVertex unless ownership is transferred through a written
            agreement after full payment.
          </p>
        </motion.div>

        {/* Limitation of Liability */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Limitation of Liability
          </h2>

          <p className="leading-8 text-slate-400">
            CodeVertex shall not be liable for indirect, incidental,
            consequential or business interruption losses arising from the use
            of our website or services.
          </p>
        </motion.div>

        {/* Termination */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Termination
          </h2>

          <p className="leading-8 text-slate-400">
            We reserve the right to suspend or terminate access to our services
            if these Terms & Conditions are violated or any unlawful activity
            is detected.
          </p>
        </motion.div>

        {/* Governing Law */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Governing Law
          </h2>

          <p className="leading-8 text-slate-400">
            These Terms & Conditions shall be governed and interpreted in
            accordance with the applicable laws of your operating jurisdiction.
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
            Contact Information
          </h2>

          <p className="leading-8 text-slate-300">
            If you have any questions regarding these Terms & Conditions,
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