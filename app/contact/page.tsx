"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Send,
  ArrowRight,
} from "lucide-react";

const contacts = [
{
  icon: Mail,
  title: "General Inquiry",
  value: "hello@codevertex.site",
  href: "mailto:hello@codevertex.site",
  note: "Fast response for new project inquiries.",
},
  {
    icon: Mail,
    title: "Technical Support",
    value: "support@codevertex.site",
    href: "mailto:support@codevertex.site",
  },
  {
    icon: Mail,
    title: "Partnerships",
    value: "partnerships@codevertex.site",
    href: "mailto:partnerships@codevertex.site",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 6390660544",
    href: "tel:+916390660544",
  },
 {
  icon: Send,
  title: "Telegram",
  value: "@CodeVertex",
  href: "https://t.me/CodeVertextech",
  note: "Fastest way to reach our team.",
},
 {
  icon: Send,
  title: "LinkedIn",
  value: "linkedin.com/company/codevertex",
  href: "https://www.linkedin.com/company/codevertex-tech/",
  note: "Quick responses for business discussions.",
},
];

export default function ContactPage() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-white">

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <section className="mx-auto max-w-7xl px-6 py-24">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
            CONTACT US
          </span>

          <h1 className="mt-6 text-5xl font-black md:text-7xl">
            Let's Build
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Something Amazing
            </span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Have a project in mind? Contact CodeVertex through any of the
            platforms below. We usually reply within 24 hours.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                      {contacts.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 transition group-hover:bg-cyan-500 group-hover:text-white">
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 break-all text-slate-400">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-cyan-400">
  {item.note}
</p>

                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-cyan-400">
                  Connect Now
                  <ArrowRight size={18} />
                </span>
              </motion.a>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="mt-20 rounded-[36px] border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-500/10 p-12 text-center"
        >
          <h2 className="text-4xl font-black text-white">
            Ready to Start Your Project?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            Contact CodeVertex today to discuss your Software, ERP, CRM,
            SaaS, AI Automation, Mobile App or Website project.
          </p>

          <Link
            href="mailto:hello@codevertex.site"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-white transition hover:bg-cyan-400"
          >
            Email Us
            <Mail size={20} />
          </Link>
        </motion.div>

      </section>

    </main>
  );
}