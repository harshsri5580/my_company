"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Rocket,
  Target,
  Eye,
  ShieldCheck,
  Award,
  Users,
} from "lucide-react";

const stats = [
  { number: "50+", label: "Projects Delivered" },
  { number: "20+", label: "Happy Clients" },
  { number: "5+", label: "Industries Served" },
  { number: "99%", label: "Client Satisfaction" },
];

export default function AboutPage() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[130px]" />
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-24">

        <motion.div
          initial={{ opacity:0,y:40 }}
          animate={{ opacity:1,y:0 }}
          transition={{ duration:.6 }}
          className="mx-auto max-w-4xl text-center"
        >

          <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
            ABOUT CODEVERTEX
          </span>

          <h1 className="mt-8 text-5xl font-black leading-tight md:text-7xl">
            Building
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Modern Software
            </span>
            <br />
            For Growing Businesses
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-400">
            CodeVertex is a modern Software Development Company delivering
            enterprise-grade ERP, CRM, SaaS, AI Automation, Mobile Apps,
            Desktop Applications and scalable web solutions worldwide.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-8 py-4 font-semibold transition hover:bg-cyan-400"
            >
              Start Project
              <ArrowRight size={20} />
            </Link>

            <Link
              href="/portfolio"
              className="rounded-xl border border-white/10 px-8 py-4 font-semibold hover:border-cyan-400 hover:text-cyan-400 transition"
            >
              View Portfolio
            </Link>

          </div>

        </motion.div>

      </section>

      {/* Story */}

      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-10 lg:grid-cols-2">

        <motion.div
          initial={{ opacity:0,x:-40 }}
          whileInView={{ opacity:1,x:0 }}
          viewport={{ once:true }}
          transition={{ duration:.6 }}
        >

          <h2 className="text-4xl font-black">
            Our Story
          </h2>

          <p className="mt-6 leading-8 text-slate-400">
            We started CodeVertex with one mission —
            build fast, secure and scalable software that helps businesses
            automate operations and accelerate growth.
          </p>

          <p className="mt-6 leading-8 text-slate-400">
            From startups to enterprise organizations,
            we transform ideas into high-quality digital products using
            modern technologies and industry best practices.
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity:0,x:40 }}
          whileInView={{ opacity:1,x:0 }}
          viewport={{ once:true }}
          transition={{ duration:.6 }}
          className="grid grid-cols-2 gap-6"
        >
                      {[
            {
              icon: Target,
              title: "Our Mission",
              desc: "Deliver secure, scalable and high-performance software solutions that help businesses grow faster.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              desc: "Become a globally trusted software development partner through innovation and quality.",
            },
            {
              icon: ShieldCheck,
              title: "Quality",
              desc: "Every project follows modern development standards, security and performance best practices.",
            },
            {
              icon: Award,
              title: "Excellence",
              desc: "Premium UI, clean architecture and maintainable code are part of every solution.",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </section>

      {/* Stats */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl"
            >
              <h3 className="text-5xl font-black text-cyan-400">
                {item.number}
              </h3>

              <p className="mt-3 text-slate-400">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

      </section>

      {/* CTA */}

      <section className="mx-auto max-w-7xl px-6 pb-24">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[40px] border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-500/10 p-12 text-center"
        >
          <Users className="mx-auto text-cyan-400" size={50} />

          <h2 className="mt-8 text-4xl font-black">
            Let's Build Something Amazing
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
            Whether you need ERP, CRM, SaaS, AI Automation or a custom software
            solution, CodeVertex is ready to help your business grow.
          </p>

          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-8 py-4 font-semibold transition hover:bg-cyan-400"
          >
            Contact Us
            <ArrowRight size={20} />
          </Link>
        </motion.div>

      </section>

    </main>
  );
}