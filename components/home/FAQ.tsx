"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What services does CodeVertex provide?",
    answer:
      "We provide Custom Software Development, ERP, CRM, SaaS Development, AI Automation, Web Development, Mobile Apps and Desktop Applications.",
  },
  {
    question: "How long does a software project take?",
    answer:
      "Project timelines depend on complexity. Small projects take 2–4 weeks, while enterprise software may require several months.",
  },
  {
    question: "Do you build custom ERP & CRM systems?",
    answer:
      "Yes. We build fully customized ERP and CRM solutions based on your business workflow and requirements.",
  },
  {
    question: "Do you offer AI Automation services?",
    answer:
      "Yes. We develop AI chatbots, workflow automation, business automation and AI-powered software solutions.",
  },
  {
    question: "Will my website be SEO optimized?",
    answer:
      "Absolutely. Every website we build is mobile responsive, SEO optimized, fast loading and follows modern best practices.",
  },
  {
    question: "Do you provide maintenance after delivery?",
    answer:
      "Yes. We offer ongoing maintenance, updates, security patches and long-term technical support.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-slate-950 py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-4xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="mb-16 text-center"
        >
          <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
            FAQ
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Frequently Asked
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Questions
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            Everything you need to know before starting your next software project.
          </p>
        </motion.div>

        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <h3 className="text-lg font-semibold text-white">
                  {faq.question}
                </h3>

                {open === index ? (
                  <Minus className="text-cyan-400" size={22} />
                ) : (
                  <Plus className="text-cyan-400" size={22} />
                )}
              </button>

              <AnimatePresence>
                {open === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: .3 }}
                  >
                    <div className="border-t border-white/10 px-6 pb-6 pt-5 text-slate-400 leading-7">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}