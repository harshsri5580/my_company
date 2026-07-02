"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const services = [
  "Software Development",
  "ERP Development",
  "CRM Development",
  "AI Automation",
];

const company = [
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Industries", href: "/industries" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Products", href: "/products" },
  { name: "Contact", href: "/contact" },
];

const legal = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Cookie Policy", href: "/cookie-policy" },
  { name: "Refund Policy", href: "/refund-policy" },
  { name: "Security Policy", href: "/security-policy" },
  { name: "Disclaimer", href: "/disclaimer" },
  { name: "Sitemap", href: "/sitemap.xml" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
       className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5"
        >

          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              Code<span className="text-cyan-400">Vertex</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              We build premium Software, ERP, CRM, SaaS, AI Automation,
              Mobile Apps and Enterprise Solutions.
            </p>

            <div className="mt-6 flex gap-3">
              <a
  href="https://www.linkedin.com/company/codevertex-tech/"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-xl border border-white/10 px-4 py-3 text-slate-300 hover:border-cyan-400 hover:text-cyan-400"
>
  LinkedIn
</a>

            <a
  href="https://t.me/CodeVertextech"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-xl border border-white/10 px-4 py-3 text-slate-300 hover:border-cyan-400 hover:text-cyan-400"
>
  Telegram
</a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 font-semibold text-white">
              Services
            </h3>

            <div className="space-y-3">
              {services.map((item) => (
                <p
                  key={item}
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition"
                >
                  <ArrowUpRight size={15} />
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 font-semibold text-white">
              Company
            </h3>

            <div className="space-y-3">
              {company.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-sm text-slate-400 transition hover:text-cyan-400"
                >
                  {item.name}
                </Link>
              ))}
            </div>


          </div>

                      {/* Legal */}
<div>
  <h3 className="mb-5 font-semibold text-white">
    Legal
  </h3>

  <div className="space-y-3">
    {legal.map((item) => (
      <Link
        key={item.name}
        href={item.href}
        className="block text-sm text-slate-400 transition hover:text-cyan-400"
      >
        {item.name}
      </Link>
    ))}
  </div>
</div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 font-semibold text-white">
              Contact
            </h3>

            <div className="space-y-5 text-sm text-slate-400">

              <div className="flex gap-3">
                <Mail className="text-cyan-400" size={18} />
                <span>hello@codevertex.site</span>
              </div>

              <div className="flex gap-3">
  <Mail className="text-cyan-400" size={18} />
  <span>partners@codevertex.site</span>
</div>
 <div className="flex gap-3">
  <Mail className="text-cyan-400" size={18} />
  <span>support@codevertex.site</span>
</div>

              <div className="flex gap-3">
                <Phone className="text-cyan-400" size={18} />
                <span>+91 6390660544</span>
              </div>

              <div className="flex gap-3">
                <MapPin className="text-cyan-400" size={18} />
                <span>India</span>
              </div>

            </div>
          </div>

        </motion.div>

        <div className="mt-14 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
  <p>© {new Date().getFullYear()} CodeVertex. All Rights Reserved.</p>

  <p className="mt-2">
    Built with Next.js • Tailwind CSS • Netlify
  </p>
</div>

      </div>
    </footer>
  );
}