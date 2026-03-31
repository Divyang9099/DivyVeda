'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const ingredients = [
  { name: 'Bhringraj', benefit: 'King of Hair Growth', img: '/images/ingredients.png' },
  { name: 'Amla', benefit: 'Nature\'s Vitamin C', img: '/images/ingredients.png' },
  { name: 'Black Sesame Oil', benefit: 'Deep Root Nourisher', img: '/images/ingredients.png' },
  { name: 'Neem', benefit: 'Scalp Purifier', img: '/images/ingredients.png' },
  { name: 'Hibiscus', benefit: 'Natural Conditioner', img: '/images/ingredients.png' },
  { name: 'Brahmi', benefit: 'Stress & Fall Control', img: '/images/ingredients.png' },
];

export default function IngredientsPreview() {
  return (
    <section className="py-24 bg-sand/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-gold font-black uppercase tracking-widest text-xs">Pure Elements</span>
            <h2 className="mt-4 text-4xl md:text-6xl font-heading font-black text-forest tracking-tighter leading-tight">
              Nature's Best <br />
              <span className="text-gold italic font-medium">Ingredients</span>
            </h2>
          </div>
          <Link
            href="/ingredients"
            className="group flex items-center gap-2 text-forest font-black uppercase tracking-widest text-sm hover:text-gold transition-colors"
          >
            See All Ingredients
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Horizontal scroll on mobile, 4-col grid on desktop */}
        <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 md:grid md:grid-cols-4 lg:grid-cols-6 md:overflow-visible md:pb-0">
          {ingredients.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex-shrink-0 w-44 md:w-auto group cursor-default"
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg mb-4 border-4 border-white group-hover:border-gold transition-colors duration-300">
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 176px, (max-width: 1024px) 25vw, 16vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/60 to-transparent" />
              </div>
              <h3 className="font-heading font-black text-forest text-base group-hover:text-gold transition-colors">{item.name}</h3>
              <p className="text-charcoal/50 text-xs font-medium mt-0.5">{item.benefit}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
