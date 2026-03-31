'use client';

import { motion } from 'framer-motion';
import { Leaf, Zap, Sprout, Snowflake, HeartPulse, Sparkles } from 'lucide-react';

const benefits = [
  {
    icon: Leaf,
    title: 'Reduces Hair Fall',
    desc: 'Bhringraj and Amla work synergistically to fortify hair roots, significantly reducing breakage and shedding.'
  },
  {
    icon: Zap,
    title: 'Boosts Hair Growth',
    desc: 'Stimulates dormant follicles with Ayurvedic herbs that have been proven over centuries to promote new growth.'
  },
  {
    icon: Sprout,
    title: 'Strengthens Roots',
    desc: 'Deep penetrating Black Sesame Oil nourishes from inside, creating strong, resilient hair from root to tip.'
  },
  {
    icon: Snowflake,
    title: 'Controls Dandruff',
    desc: 'Neem\'s natural antifungal properties cleanse the scalp of impurities that cause flaking and itchiness.'
  },
  {
    icon: HeartPulse,
    title: 'Improves Scalp Health',
    desc: 'Improved blood circulation and balanced sebum production creates the ideal environment for healthy hair.'
  },
  {
    icon: Sparkles,
    title: 'Adds Natural Shine',
    desc: 'Cold-pressed oils seal the hair cuticle, reflecting light naturally for beautiful, mirror-like shine.'
  },
];


export default function Benefits() {
  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-gold font-black uppercase tracking-widest text-xs">Proven Efficacy</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-heading font-black text-forest tracking-tighter leading-tight">
            Why Divy Veda <span className="text-gold italic font-medium">Works</span>
          </h2>
        </motion.div>

        {/* 3-col grid (2 on mobile) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, boxShadow: '0 20px 60px -10px rgba(26,59,52,0.15)' }}
              className="group bg-white rounded-3xl p-6 md:p-10 border border-sand/50 shadow-sm transition-all duration-500 cursor-default"
            >
              <div className="w-14 h-14 bg-gold/10 group-hover:bg-gold/20 rounded-2xl flex items-center justify-center text-gold mb-6 transition-colors">
                <b.icon size={28} />
              </div>
              <h3 className="text-xl font-heading font-black text-forest mb-3 group-hover:text-gold transition-colors">
                {b.title}
              </h3>
              <p className="text-charcoal/60 text-sm leading-relaxed font-medium">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
