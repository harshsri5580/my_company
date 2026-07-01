"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Michael Johnson",
    company: "Construction Company",
    review:
      "CodeVertex delivered our ERP on time with excellent quality. Their communication and technical expertise exceeded our expectations.",
  },
  {
    name: "David Wilson",
    company: "HVAC Business",
    review:
      "Professional team with outstanding support. Our CRM streamlined our operations and improved customer management significantly.",
  },
  {
    name: "Sarah Thompson",
    company: "Healthcare Startup",
    review:
      "Their AI automation solution reduced manual work and improved efficiency. Highly recommended for custom software projects.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="mb-16 text-center"
        >
          <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
            CLIENT TESTIMONIALS
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            What Our
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Clients Say
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            Trusted by startups, SMEs and enterprise businesses worldwide.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              transition={{ duration: .5, delay: index * .1 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <Quote className="mb-5 text-cyan-400" size={40} />

              <div className="mb-5 flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              <p className="leading-7 text-slate-300">
                "{item.review}"
              </p>

              <div className="mt-8 border-t border-white/10 pt-5">
                <h4 className="font-bold text-white">
                  {item.name}
                </h4>

                <p className="text-sm text-cyan-400">
                  {item.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}