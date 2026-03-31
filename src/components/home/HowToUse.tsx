'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Warm the Oil',
    desc: 'Place the bottle in warm water for 2-3 minutes. Warm oil opens hair follicles and allows deeper absorption of herbal goodness.',
    emoji: '🌡️',
  },
  {
    num: '02',
    title: 'Massage Gently',
    desc: 'Section your hair and apply to the scalp. Massage in slow circular motions for 10–15 minutes to stimulate blood flow.',
    emoji: '🤲',
  },
  {
    num: '03',
    title: 'Leave Overnight',
    desc: 'For best results, leave for at least 1-2 hours or overnight. Wash off with a mild herbal shampoo. Repeat 3x per week.',
    emoji: '🌙',
  },
];

export default function HowToUse() {
  return (
    <section className="py-24 md:py-32 bg-forest relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_20%_80%,_#b89150_0%,_transparent_50%),radial-gradient(circle_at_80%_20%,_#b89150_0%,_transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-gold font-black uppercase tracking-widest text-xs">Simple Ritual</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-heading font-black text-white tracking-tighter leading-tight">
            How to <span className="text-gold italic font-medium">Use</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          {/* Connector line on desktop */}
          <div className="hidden md:block absolute top-14 left-1/6 right-1/6 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.18, duration: 0.7 }}
              className="flex flex-col items-center text-center relative"
            >
              {/* Numbered circle */}
              <div className="w-28 h-28 rounded-full bg-gold/10 border-2 border-gold/30 flex flex-col items-center justify-center mb-8 relative z-10">
                <span className="text-4xl mb-1">{step.emoji}</span>
                <span className="text-gold text-[10px] font-black uppercase tracking-widest">{step.num}</span>
              </div>

              <h3 className="text-2xl font-heading font-black text-white mb-4">{step.title}</h3>
              <p className="text-sand/60 text-sm leading-relaxed font-medium max-w-xs">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
