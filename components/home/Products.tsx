"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  Building2,
  Users,
  Boxes,
  Receipt,
  Bot,
  ArrowRight,
} from "lucide-react";

const products = [
  {
    icon: Shield,
    title: "TrafficIntelAI",
    category: "AI SaaS",
    desc: "AI-powered visitor intelligence, bot detection, VPN detection and traffic quality monitoring.",
    link: "https://trafficintelai.com",
  },
  {
    icon: Building2,
    title: "Construction ERP",
    category: "ERP",
    desc: "Manage projects, BOQ, inventory, billing, vendors, payroll and reports.",
    link: "https://erp-system-rouge-nine.vercel.app/",
  },
  {
    icon: Users,
    title: "Business CRM",
    category: "CRM",
    desc: "Customer management, quotations, invoices, follow-ups and sales automation.",
    link: "/contact",
  },
//   {
//     icon: Boxes,
//     title: "Inventory System",
//     category: "Inventory",
//     desc: "Stock management, warehouse, purchase orders and inventory tracking.",
//     link: "/contact",
//   },
//   {
//     icon: Receipt,
//     title: "Invoice System",
//     category: "Finance",
//     desc: "Professional invoicing, GST, payment tracking and reporting.",
//     link: "/contact",
//   },
//   {
//     icon: Bot,
//     title: "AI Automation",
//     category: "Automation",
//     desc: "Custom AI workflows, chatbots and business process automation.",
//     link: "/contact",
//   },
];

export default function Products() {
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
          className="mx-auto mb-20 max-w-3xl text-center"
        >

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
            OUR PRODUCTS
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Ready to Use
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Products
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Powerful business software and AI products designed to help companies
            automate, manage and grow faster.
          </p>

        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                      {products.map((product, index) => {
            const Icon = product.icon;

            return (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
              >
                <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10" />

                <div className="relative">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 transition group-hover:bg-cyan-500 group-hover:text-white">
                    <Icon size={30} />
                  </div>

                  <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
                    {product.category}
                  </span>

                  <h3 className="mt-5 text-2xl font-bold text-white">
                    {product.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">
                    {product.desc}
                  </p>

                  {/* <Link
                    href={product.link}
                    target={product.link.startsWith("http") ? "_blank" : "_self"}
                    className="mt-8 inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-cyan-300"
                  >
                    Learn More
                    <ArrowRight size={18} />
                  </Link> */}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-500/10 p-10 text-center"
        >
          <h3 className="text-3xl font-bold text-white">
            Looking for a Custom Product?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            We build custom ERP, CRM, SaaS, AI Automation, Mobile Apps and
            Enterprise Software tailored to your business requirements.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-8 py-4 font-semibold text-white transition hover:bg-cyan-400"
          >
            Request a Demo
            <ArrowRight size={20} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}