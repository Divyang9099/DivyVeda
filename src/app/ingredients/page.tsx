'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, Leaf } from 'lucide-react';

const herbs = [
  {
    name: 'Bhringraj',
    sanskrit: 'Keshraj',
    title: 'King of Hair Herbs',
    benefits: ['Activates dormant follicles', 'Reduces stress-related hair fall', 'Improves scalp blood circulation', 'Prevents premature greying'],
    why: 'Known in Ayurveda as the ultimate Kesharaja (Lord of Hair), Bhringraj is our primary active herb — harvested in the peak monsoon season when its phytonutrients are at maximum concentration.',
    tradition: 'Used 3000+ years in Ayurveda',
    color: 'bg-emerald-50',
    accentColor: 'border-emerald-200',
  },
  {
    name: 'Amla',
    sanskrit: 'Amalaki / Indian Gooseberry',
    title: "Nature's Vitamin C Bomb",
    benefits: ['Richest natural source of Vitamin C', 'Strengthens hair from root to tip', 'Adds natural lustrous shine', 'Slows premature greying'],
    why: 'Amla has been used in Ayurvedic hair formulas for over 5,000 years. Its high Vitamin C content protects hair follicles from free radical damage — making it indispensable in our formula.',
    tradition: 'Used 5000+ years in Ayurveda',
    color: 'bg-yellow-50',
    accentColor: 'border-yellow-200',
  },
  {
    name: 'Black Sesame Oil',
    sanskrit: 'Til Taila',
    title: 'The Sacred Carrier Oil',
    benefits: ['Deeply penetrating carrier base', 'Rich in Omega 3, 6 & 9', 'Natural UV protection for hair', 'Nourishes and darkens hair naturally'],
    why: "Unlike mineral or paraffin oils, Black Sesame Oil is one of the few oils that penetrates the full hair shaft — not just coating it. This is why Ayurveda chose it as the primary base oil, and we honour that wisdom.",
    tradition: 'Ancient hair conditioning oil',
    color: 'bg-stone-50',
    accentColor: 'border-stone-200',
  },
  {
    name: 'Neem',
    sanskrit: 'Nimba',
    title: "Nature's Antiseptic",
    benefits: ['Eliminates dandruff-causing fungi', 'Antibacterial scalp purification', 'Reduces itching and irritation', 'Regulates scalp oil production'],
    why: 'Neem is scientifically proven to have powerful antifungal and antibacterial properties. For people suffering from persistent dandruff or scalp infections, Neem is the Ayurvedic solution that actually works.',
    tradition: 'Natural antiseptic herb',
    color: 'bg-lime-50',
    accentColor: 'border-lime-200',
  },
  {
    name: 'Hibiscus',
    sanskrit: 'Gudhal / Japapushpa',
    title: 'The Natural Conditioner',
    benefits: ['Prevents split ends and breakage', 'Deeply moisturises hair shaft', 'Stimulates collagen production', 'Adds slip and softness naturally'],
    why: "Hibiscus flowers and leaves are packed with amino acids — the building blocks of keratin. They naturally condition hair without silicones, giving it that smooth, shiny feel you'd expect from expensive products.",
    tradition: 'Hair loss prevention herb',
    color: 'bg-rose-50',
    accentColor: 'border-rose-200',
  },
  {
    name: 'Brahmi',
    sanskrit: 'Bacopa Monnieri',
    title: 'The Brain & Hair Tonic',
    benefits: ['Improves scalp micro-circulation', 'Reduces stress-linked hair loss', 'Strengthens hair protein structure', 'Calms the mind and nervous system'],
    why: 'Brahmi is an adaptogen — it helps the body cope with stress at a cellular level. Since stress is the leading modern cause of hair fall, Brahmi is our answer to hair loss that stems from anxiety and lifestyle.',
    tradition: 'Ancient brain & hair tonic',
    color: 'bg-blue-50',
    accentColor: 'border-blue-200',
  },
  {
    name: 'Fenugreek',
    sanskrit: 'Methi',
    title: 'The Root Strengthener',
    benefits: ['Reduces hair breakage significantly', 'Rich in protein and nicotinic acid', 'Conditions and softens hair', 'Natural treatment for thinning hair'],
    why: "Fenugreek seeds are a powerhouse of hair-building protein. In traditional hair packs used across India for centuries, Methi has always been the go-to remedy for thin, brittle hair that breaks easily.",
    tradition: 'Traditional hair pack ingredient',
    color: 'bg-orange-50',
    accentColor: 'border-orange-200',
  },
  {
    name: 'Kalonji',
    sanskrit: 'Nigella Sativa / Onion Seeds',
    title: "The 'Blessed Seed'",
    benefits: ['Boosts dormant hair regrowth', 'Anti-thinning properties', 'Thymoquinone promotes follicle health', 'Anti-inflammatory scalp action'],
    why: 'The Prophet Muhammad (PBUH) reportedly called Kalonji a cure for everything except death. Modern science validates its Thymoquinone content — a compound proven to promote hair regrowth in clinical trials.',
    tradition: "Known as 'the blessed seed'",
    color: 'bg-purple-50',
    accentColor: 'border-purple-200',
  },
  {
    name: 'Curry Leaves',
    sanskrit: 'Kadi Patta / Murraya Koenigii',
    title: 'The Greying Preventor',
    benefits: ['Prevents premature greying', 'Rich in Beta-carotene', 'Strengthens hair roots', 'Adds natural shine and moisture'],
    why: 'Curry leaves are loaded with Beta-carotene (Vitamin A precursor) — crucial for melanin production in hair follicles. Regular use significantly slows and can reverse early-stage premature greying.',
    tradition: 'Rich in Beta-carotene',
    color: 'bg-green-50',
    accentColor: 'border-green-200',
  },
  {
    name: 'Ashwagandha',
    sanskrit: 'Withania Somnifera',
    title: 'The Stress Buster Root',
    benefits: ['Reduces cortisol (stress hormone)', 'Prevents stress-related hair fall', 'Supports thyroid health (linked to hair)', 'Strengthens hair from within'],
    why: "Ashwagandha is the world's most studied adaptogen. By reducing cortisol levels, it directly tackles one of the biggest causes of modern hair loss — chronic stress. A root that heals from the inside out.",
    tradition: 'Adaptogen root herb',
    color: 'bg-amber-50',
    accentColor: 'border-amber-200',
  },
  {
    name: 'Tulsi',
    sanskrit: 'Holy Basil / Ocimum Tenuiflorum',
    title: "India's Sacred Herb",
    benefits: ['Purifies scalp of toxins', 'Cooling and anti-inflammatory', 'Antifungal scalp protection', 'Improves blood flow to follicles'],
    why: 'Tulsi has been the centrepiece of Indian wellness traditions for millennia. Its cooling, purifying properties are especially beneficial for people with oily, inflamed scalps — creating the perfect environment for growth.',
    tradition: 'Sacred Ayurvedic herb',
    color: 'bg-teal-50',
    accentColor: 'border-teal-200',
  },
  {
    name: 'Jatamansi',
    sanskrit: 'Nardostachys Jatamansi',
    title: 'The Rare Mountain Herb',
    benefits: ['Calms scalp inflammation', 'Promotes new hair growth', 'Rare Himalayan origin', 'Balances Vata (air element) in scalp'],
    why: "Jatamansi is one of Ayurveda's rarest and most prized scalp herbs, grown only at high Himalayan altitudes. Its calming properties directly address scalp inflammation — the silent root cause of many hair problems.",
    tradition: 'Rare mountain Himalayan herb',
    color: 'bg-indigo-50',
    accentColor: 'border-indigo-200',
  },
];

export default function IngredientsPage() {
  return (
    <div className="bg-cream">
      {/* ─── Hero Header ─── */}
      <section className="bg-forest pt-40 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_70%,_#b89150_0%,_transparent_50%),radial-gradient(circle_at_70%_30%,_#b89150_0%,_transparent_50%)]" />
        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-gold font-black uppercase tracking-widest text-xs">What's Inside</span>
            <h1 className="mt-6 text-5xl md:text-8xl font-heading font-black text-white leading-[0.85] tracking-tighter">
              Nothing <br />
              <span className="text-gold italic font-medium">but Nature.</span>
            </h1>
            <p className="mt-8 text-xl text-sand/70 font-medium leading-relaxed max-w-2xl mx-auto">
              12 powerful Ayurvedic herbs, each hand-selected for a specific purpose — working together to create 
              the most effective natural hair oil we know how to make.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── Ingredients Grid ─── */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 gap-10">
            {herbs.map((herb, index) => (
              <motion.div
                key={herb.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05, duration: 0.7 }}
                className={`${herb.color} border ${herb.accentColor} rounded-[3rem] p-10 md:p-16 relative overflow-hidden group`}
              >
                {/* Number */}
                <div className="absolute top-8 right-10 text-8xl md:text-9xl font-heading font-black text-black/5 select-none">
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start relative z-10">
                  {/* Image */}
                  <div className="flex-shrink-0 w-full lg:w-64">
                    <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white group-hover:shadow-xl transition-shadow">
                      <Image
                        src="/images/ingredients.png"
                        alt={herb.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 256px"
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="mt-4 text-center">
                      <span className="text-xs font-bold uppercase tracking-widest text-charcoal/40">{herb.tradition}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-6">
                    {/* Names */}
                    <div>
                      <span className="text-xs font-black uppercase tracking-widest text-charcoal/40">{herb.sanskrit}</span>
                      <h2 className="text-4xl md:text-6xl font-heading font-black text-forest leading-tight tracking-tighter mt-1">
                        {herb.name}
                      </h2>
                      <p className="text-lg font-heading italic text-sage mt-1">{herb.title}</p>
                    </div>

                    {/* Benefits */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {herb.benefits.map((b) => (
                        <div key={b} className="flex items-center gap-3 bg-white/60 px-4 py-3 rounded-2xl border border-white">
                          <CheckCircle2 className="text-gold flex-shrink-0" size={18} />
                          <span className="text-sm font-bold text-charcoal">{b}</span>
                        </div>
                      ))}
                    </div>

                    {/* Why it's in our formula */}
                    <div className="p-6 bg-white/70 rounded-2xl border border-white">
                      <div className="flex items-center gap-2 mb-3">
                        <Leaf className="text-gold" size={16} />
                        <span className="text-xs font-black uppercase tracking-widest text-gold">Why it's in Divy Veda</span>
                      </div>
                      <p className="text-charcoal/70 text-sm leading-relaxed font-medium">{herb.why}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Zero Chemicals Promise ─── */}
      <section className="py-24 bg-forest">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-heading font-black text-white tracking-tighter mb-6">
              Zero Chemicals. <br />
              <span className="text-gold italic font-medium">Pure Results.</span>
            </h2>
            <p className="text-sand/60 text-lg font-medium mb-10 max-w-2xl mx-auto">
              No mineral oils, no parabens, no artificial fragrances. What you see on the label is exactly what's in the bottle.
            </p>
            <Link
              href="/product"
              className="inline-block px-12 py-6 bg-gold text-forest font-black uppercase tracking-widest rounded-full hover:bg-white hover:scale-105 transition-all shadow-2xl"
            >
              Order Your Bottle
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}