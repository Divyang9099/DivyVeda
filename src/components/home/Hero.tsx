'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-forest">
      {/* ─── Clean looping video, no sound ─── */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        poster="/images/hero.png"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* ─── Very subtle bottom vignette only (not blocking video) ─── */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />

      {/* ─── Bottom-left content in minimal style ─── */}
      <div className="absolute bottom-0 left-0 right-0 z-10 px-8 md:px-12 pb-16 md:pb-20">
        <div className="max-w-xl">
          {/* Pre-label */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-gold/90 text-[11px] font-bold uppercase tracking-[0.35em] mb-4"
          >
            Pure Ayurvedic Tradition
          </motion.p>

          {/* H1 — clean, minimal */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.9 }}
            className="text-4xl md:text-6xl font-heading font-black text-white leading-[1.05] tracking-tight mb-3"
          >
            Pure Ayurvedic <br />
            <span className="font-medium italic text-gold">Hair Oil</span>
          </motion.h1>

          {/* Sub-line — minimal */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-white/60 text-sm font-normal tracking-wide mb-8"
          >
            Handcrafted with 20+ years of tradition&nbsp;&nbsp;·&nbsp;&nbsp;100% Natural
          </motion.p>

          {/* CTA Buttons — minimal row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
            className="flex items-center gap-4 flex-wrap"
          >
            <Link
              href="/product"
              className="px-8 py-3.5 bg-gold text-forest text-sm font-bold uppercase tracking-widest rounded-full hover:bg-white transition-all duration-300 shadow-lg"
            >
              Shop Now
            </Link>
            <Link
              href="/about"
              className="px-8 py-3.5 border border-white/40 text-white text-sm font-normal tracking-wide rounded-full hover:bg-white/10 transition-all duration-300"
            >
              Our Story
            </Link>
          </motion.div>

          {/* Trust row — tiny, clean */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex items-center gap-5 mt-8 flex-wrap"
          >
            {['🌿 Natural', '🤲 Handmade', '✅ No Chemicals', '⭐ 20+ Years'].map((badge) => (
              <span key={badge} className="text-white/50 text-[11px] font-medium tracking-wide">
                {badge}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ─── Scroll indicator — bottom center ─── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 right-10 z-10 flex flex-col items-center gap-1.5 animate-bounce-slow"
      >
        <ArrowDown className="text-white/40" size={18} />
        <span className="text-white/30 text-[10px] uppercase tracking-[0.3em] font-medium" style={{ writingMode: 'vertical-rl' }}>
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
