'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Quote } from 'lucide-react';

export default function OurStory() {
  return (
    <section className="py-24 md:py-32 bg-cream relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-forest/4 -skew-x-12 transform translate-x-1/2 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative group h-[480px] md:h-[640px] w-full order-2 lg:order-1"
          >
            <div className="absolute -inset-3 border-2 border-gold/25 rounded-[3rem] -rotate-2 transition-transform group-hover:rotate-0 duration-700" />
            <div className="absolute -inset-3 border-2 border-forest/10 rounded-[3rem] rotate-2 transition-transform group-hover:rotate-0 duration-700" />
            <Image
              src="/images/story.png"
              alt="Father handcrafting Ayurvedic oil in Palitana"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover rounded-[2.5rem] shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-[1.5s]"
            />
            {/* Floating quote card */}
            <div className="absolute bottom-8 -right-6 md:-right-12 bg-forest p-8 rounded-3xl shadow-2xl max-w-xs hidden md:block">
              <Quote className="text-gold mb-3" size={28} />
              <p className="text-white text-sm font-heading font-medium leading-snug italic">
                "This oil is not just a product — it is 20 years of trust, tradition, and nature's wisdom in a bottle."
              </p>
              <p className="text-gold text-xs font-black uppercase tracking-widest mt-4">— Farmer from Palitana</p>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col space-y-8 order-1 lg:order-2"
          >
            <div>
              <span className="text-gold font-black uppercase tracking-widest text-xs">Our Heritage</span>
              <h2 className="mt-4 text-4xl md:text-6xl font-heading font-black text-forest leading-tight tracking-tighter">
                20 Years of <br />
                <span className="text-gold italic font-medium">Tradition</span>
              </h2>
            </div>

            <div className="space-y-5 text-charcoal/75 text-lg leading-relaxed font-medium">
              <p>
                Divy Veda was born from deep love — my father, a dedicated farmer from Palitana, Bhavnagar, 
                spent over two decades silently perfecting an ancient Ayurvedic hair oil recipe for our family.
              </p>
              <p>
                He handpicked every herb at the right season, cold-pressed every drop, and never once considered 
                adding a single chemical. What he created was not a product — it was medicine, love, and legacy.
              </p>
              <div className="p-6 bg-forest/5 border-l-4 border-gold rounded-r-2xl italic text-charcoal/80">
                "From our farm in Palitana, Bhavnagar to your home — pure, uncompromised, and handcrafted exactly 
                as nature intended."
              </div>
            </div>

            <Link
              href="/about"
              className="group inline-flex items-center gap-3 text-forest font-black uppercase tracking-widest text-sm hover:text-gold transition-colors"
            >
              Read Full Story
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
