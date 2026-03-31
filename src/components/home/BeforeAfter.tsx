'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function BeforeAfter() {
  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-black uppercase tracking-widest text-xs">Proof of Purity</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-heading font-black text-forest tracking-tighter">
            Real Results, <span className="text-gold italic font-medium">Real People</span>
          </h2>
          <p className="mt-6 text-charcoal/60 text-lg font-medium">
            Real results from real customers — 90 days of regular use
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white"
          >
            <div className="relative aspect-[4/5]">
              <Image
                src="/images/before.png"
                alt="Before — Hair before using Divy Veda"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                className="object-cover"
              />
            </div>
            <div className="absolute top-6 left-6 bg-charcoal/70 backdrop-blur-sm text-white text-sm font-black uppercase tracking-widest px-5 py-2 rounded-full">
              Before
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/70 to-transparent p-8">
              <p className="text-white/80 text-sm font-medium">Thin, lifeless hair with heavy fall</p>
            </div>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="relative rounded-[3rem] overflow-hidden shadow-2xl border-4 border-gold/40"
          >
            <div className="relative aspect-[4/5]">
              <Image
                src="/images/after.png"
                alt="After — Hair after 90 days of Divy Veda"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                unoptimized
                className="object-cover"
              />
            </div>
            <div className="absolute top-6 left-6 bg-gold text-forest text-sm font-black uppercase tracking-widest px-5 py-2 rounded-full">
              After 90 Days
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-forest/70 to-transparent p-8">
              <p className="text-white text-sm font-bold">Thick, lustrous hair with minimal fall</p>
            </div>
          </motion.div>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-charcoal/30 text-xs font-medium mt-8">
          * Results may vary per individual. Consistent use recommended for best outcomes.
        </p>
      </div>
    </section>
  );
}
