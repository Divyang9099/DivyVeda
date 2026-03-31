'use client';

import { motion } from 'framer-motion';
import { Leaf, Hand, ShieldCheck, Star } from 'lucide-react';

const badges = [
  { icon: Leaf, label: '100% Natural' },
  { icon: Hand, label: 'Handmade' },
  { icon: ShieldCheck, label: 'Chemical-Free' },
  { icon: Star, label: '20+ Years' },
];

export default function TrustBar() {
  return (
    <section className="bg-forest py-5">
      <div className="max-w-5xl mx-auto px-6">
        {/* Desktop: fixed row | Mobile: scrollable strip */}
        <div className="flex gap-4 overflow-x-auto scrollbar-hide md:justify-center md:overflow-visible">
          {badges.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex-shrink-0 flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-full"
            >
              <b.icon className="text-gold" size={18} />
              <span className="text-white text-sm font-bold tracking-wide whitespace-nowrap">{b.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
