'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Truck, Wallet } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-24 md:py-32 bg-forest relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_left,_#b89150_0%,_transparent_60%),radial-gradient(ellipse_at_bottom_right,_#b89150_0%,_transparent_60%)]" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-8"
        >
          <h2 className="text-4xl md:text-7xl font-heading font-black text-gold leading-tight tracking-tighter">
            Start Your Ayurvedic <br />
            <span className="text-white italic font-medium">Hair Journey Today</span>
          </h2>

          <div className="flex flex-col sm:flex-row items-center gap-4 text-sand/70 text-sm font-medium">
            <span className="flex items-center gap-2">
              <Truck size={16} className="text-gold" />
              Free delivery on orders above ₹499
            </span>
            <span className="hidden sm:block text-white/20">|</span>
            <span className="flex items-center gap-2">
              <Wallet size={16} className="text-gold" />
              COD Available
            </span>
          </div>

          <Link
            href="/product"
            className="px-14 py-6 bg-gold text-forest font-black uppercase tracking-widest text-base rounded-full hover:bg-white hover:text-forest hover:scale-105 transition-all duration-300 shadow-2xl shadow-gold/20"
          >
            Shop Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
