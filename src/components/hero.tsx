"use client";

import { motion } from "framer-motion";
import { Clock, ShieldCheck, Truck, Award } from "lucide-react";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] as const } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0b2a4a] via-[#0a5c8a] to-[#0284c7]">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b2a4a]/80 to-transparent" />

      <motion.div
        className="container relative z-10 pt-24 pb-16 md:pt-32 md:pb-24"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-3xl">
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-white/10"
          >
            <ShieldCheck className="w-4 h-4" />
            Authorized & Trusted Distributor
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight tracking-tight"
          >
            Best Price,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-200">
              Finest Quality
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg md:text-xl text-blue-100/80 max-w-xl leading-relaxed"
          >
            Trusted distributor of dental equipment, devices, and supplies.
            Best prices for your clinic and dental hospital.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium px-4 py-2 rounded-full border border-white/10 w-fit"
          >
            <Clock className="w-4 h-4 text-cyan-300" />
            Open Mon - Fri 08:00 - 17:00 WIB
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#products"
              className="inline-flex items-center gap-2 bg-white text-[#0a5c8a] font-semibold px-8 py-3 rounded-full hover:bg-white/90 transition-all shadow-lg shadow-black/20 text-base"
            >
              View Products
            </a>
            <a
              href="https://wa.me/6281234567890?text=Halo%20Natural%20Dental%2C%20saya%20ingin%20konsultasi%20produk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-transparent text-white font-medium px-8 py-3 rounded-full border-2 border-white/30 hover:bg-white/10 transition-all text-base"
            >
              Consult via WhatsApp
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl"
        >
          {[
            { icon: Truck, label: "Nationwide Delivery" },
            { icon: ShieldCheck, label: "Genuine & Warranted Products" },
            { icon: Award, label: "Direct Distributor Pricing" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 text-white/80 text-sm"
            >
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5 text-cyan-300" />
              </div>
              <span>{item.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
