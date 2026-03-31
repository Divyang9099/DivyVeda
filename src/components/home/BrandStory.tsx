'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function BrandStory() {
  return (
    <section className="py-24 md:py-32 bg-cream/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-forest/5 -skew-x-12 transform origin-top translate-x-1/2"></div>
      
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        {/* Story Illustration */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative group h-[500px] md:h-[600px] w-full"
        >
          <div className="absolute -inset-4 border-2 border-gold/20 rounded-2xl -rotate-3 transition-transform group-hover:rotate-0 duration-500"></div>
          <div className="absolute -inset-4 border-2 border-forest/10 rounded-2xl rotate-3 transition-transform group-hover:rotate-0 duration-500"></div>
          <Image 
            src="/images/story.png"
            alt="Traditional Ayurvedic Handcrafting"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover rounded-xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-[1.5s]"
          />
          <div className="absolute bottom-10 -right-10 bg-forest p-10 rounded-2xl shadow-2xl max-w-xs hidden md:block">
            <Quote className="text-gold mb-4" size={32} />
            <p className="text-white text-lg font-heading font-medium leading-tight">
              "This oil is not just a product — it is 20 years of trust, tradition, and nature's wisdom in a bottle."
            </p>
            <p className="text-gold text-sm font-bold uppercase tracking-widest mt-6">— Farmer from Palitana</p>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col space-y-8"
        >
          <div className="flex flex-col space-y-2">
            <h4 className="text-gold font-black uppercase tracking-widest text-xs">Our Heritage</h4>
            <h2 className="text-4xl md:text-6xl font-heading font-black text-forest leading-tight tracking-tighter">
              Born from the Soil of <span className="underline decoration-gold underline-offset-8">Bhavnagar.</span>
            </h2>
          </div>

          <div className="space-y-6 text-charcoal/80 text-lg leading-relaxed font-medium">
            <p>
              Divy Veda is a premium, 100% natural Ayurvedic hair oil brand born from over 20 years of traditional knowledge. 
              Our founder, a dedicated farmer from Palitana, Bhavnagar, has been hand-crafting this powerful hair oil using ancient Ayurvedic methods.
            </p>
            <p className="bg-sand/30 p-6 border-l-4 border-gold rounded-r-xl italic shadow-inner">
              "Combining potent herbs like Bhringraj, Amla, and Black Sesame Oil without any chemicals — just the way nature intended."
            </p>
            <p>
              From small-batch seasonal production to a nationwide movement, we've stayed true to our roots: 
              Farm-to-bottle, Zero middlement, and Pure quality guaranteed.
            </p>
          </div>

          <div className="pt-6">
            <div className="grid grid-cols-2 gap-8 border-t border-sand pt-8">
              <div className="flex flex-col">
                <span className="text-4xl font-heading font-black text-forest">20+</span>
                <span className="text-xs uppercase font-bold text-gold tracking-widest">Years of Trust</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-heading font-black text-forest">100%</span>
                <span className="text-xs uppercase font-bold text-gold tracking-widest">Handcrafted</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
