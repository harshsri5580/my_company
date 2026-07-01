"use client";

import { motion } from "framer-motion";
import {
  BadgeDollarSign,
  CircleDollarSign,
  Ban,
  XCircle,
} from "lucide-react";

export default function RefundPolicyPage() {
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
          initial={{ opacity:0,y:40 }}
          animate={{ opacity:1,y:0 }}
          transition={{ duration:.6 }}
          className="text-center"
        >

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400">
            <BadgeDollarSign size={40}/>
          </div>

          <h1 className="mt-8 text-5xl font-black md:text-7xl">
            Refund
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Policy
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            This Refund Policy explains when refunds are available for
            CodeVertex products and software development services.
          </p>

        </motion.div>

      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-6 pb-24">

        {/* Refund Eligibility */}

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <CircleDollarSign className="text-cyan-400" size={34}/>

            <h2 className="text-3xl font-bold">
              Refund Eligibility
            </h2>
          </div>

          <ul className="list-disc space-y-4 pl-6 leading-8 text-slate-400">
            <li>Refund requests are reviewed individually.</li>
            <li>Refunds may be approved only if work has not started.</li>
            <li>Approved refunds are processed using the original payment method.</li>
            <li>Any completed work is not eligible for a refund.</li>
          </ul>

        </motion.div>

        {/* Non Refundable */}

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <Ban className="text-cyan-400" size={34}/>

            <h2 className="text-3xl font-bold">
              Non-Refundable Services
            </h2>
          </div>

          <ul className="list-disc space-y-4 pl-6 leading-8 text-slate-400">
            <li>Completed software development work.</li>
            <li>Custom ERP, CRM and SaaS development.</li>
            <li>Consultation and planning services.</li>
            <li>Third-party software or license fees.</li>
            <li>Domain names, hosting and cloud services.</li>
          </ul>

        </motion.div>

        {/* Cancellation */}

        <motion.div
          initial={{ opacity:0,y:30 }}
          whileInView={{ opacity:1,y:0 }}
          viewport={{ once:true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <div className="mb-5 flex items-center gap-4">
            <XCircle className="text-cyan-400" size={34}/>

            <h2 className="text-3xl font-bold">
              Cancellation Policy
            </h2>
          </div>

          <p className="leading-8 text-slate-400">
            Clients may request project cancellation before development
            begins. Once project work has started, refunds or cancellations
            will depend on completed milestones and work already delivered.
          </p>

        </motion.div>
                {/* Refund Processing */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Refund Processing Time
          </h2>

          <p className="leading-8 text-slate-400">
            Approved refunds are generally processed within 7–14 business
            days. The actual processing time depends on your payment
            provider or financial institution.
          </p>
        </motion.div>

        {/* Exceptions */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <h2 className="mb-5 text-3xl font-bold">
            Exceptions
          </h2>

          <ul className="list-disc space-y-3 pl-6 leading-8 text-slate-400">
            <li>Custom-developed software is generally non-refundable after development begins.</li>
            <li>Milestone payments are non-refundable once approved by the client.</li>
            <li>Third-party services, hosting, domains and software licenses are non-refundable.</li>
            <li>Digital products already delivered cannot be refunded.</li>
          </ul>
        </motion.div>

        {/* Changes */}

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
            CodeVertex may update this Refund Policy at any time.
            The latest version will always be available on this page.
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
            If you have any questions regarding this Refund Policy or need
            assistance with a refund request, please contact us.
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