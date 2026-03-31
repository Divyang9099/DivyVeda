'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai, Maharashtra',
    stars: 5,
    text: 'I\'ve been using Divy Veda for 3 months and my hair fall has reduced dramatically. My hair feels so thick and healthy now!',
    avatar: 'PS',
  },
  {
    name: 'Kavita Patel',
    location: 'Ahmedabad, Gujarat',
    stars: 5,
    text: 'Finally a product that actually works! The aroma is divine and I can see new growth in areas that were thinning. 100% recommended.',
    avatar: 'KP',
  },
  {
    name: 'Rekha Desai',
    location: 'Surat, Gujarat',
    stars: 5,
    text: 'As someone who has tried dozens of oils, this is genuinely different. The oil penetrates deep and my scalp feels nourished for days.',
    avatar: 'RD',
  },
  {
    name: 'Anjali Mehta',
    location: 'Pune, Maharashtra',
    stars: 5,
    text: 'My mother recommended this and I\'m so glad I listened. Hair texture improved within 2 weeks. Pure Ayurvedic magic!',
    avatar: 'AM',
  },
  {
    name: 'Sunita Verma',
    location: 'Jaipur, Rajasthan',
    stars: 5,
    text: 'No chemicals, amazing results. I even got my husband to use it for his thinning hair. We\'re both very happy customers.',
    avatar: 'SV',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % reviews.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + reviews.length) % reviews.length);
  };

  // Auto-scroll
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section className="py-24 md:py-32 bg-sand/40">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-gold font-black uppercase tracking-widest text-xs">Real People, Real Results</span>
          <h2 className="mt-4 text-4xl md:text-6xl font-heading font-black text-forest tracking-tighter">
            What Our Customers <span className="text-gold italic font-medium">Say</span>
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="bg-white rounded-[3rem] p-10 md:p-16 shadow-xl border border-sand/40 text-center"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(reviews[current].stars)].map((_, i) => (
                  <Star key={i} size={20} className="text-gold fill-gold" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-xl md:text-2xl font-heading italic text-charcoal/80 leading-relaxed mb-10">
                &ldquo;{reviews[current].text}&rdquo;
              </p>

              {/* Avatar + Info */}
              <div className="flex items-center justify-center gap-4">
                <div className="w-14 h-14 rounded-full bg-forest flex items-center justify-center text-white font-black text-lg">
                  {reviews[current].avatar}
                </div>
                <div className="text-left">
                  <p className="font-heading font-black text-forest text-lg">{reviews[current].name}</p>
                  <p className="text-charcoal/40 text-sm font-medium">{reviews[current].location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full border-2 border-forest/20 flex items-center justify-center text-forest hover:bg-forest hover:text-white hover:border-forest transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          {/* Dots */}
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                className={`rounded-full transition-all duration-300 ${
                  i === current ? 'w-8 h-3 bg-gold' : 'w-3 h-3 bg-forest/20'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-12 h-12 rounded-full border-2 border-forest/20 flex items-center justify-center text-forest hover:bg-forest hover:text-white hover:border-forest transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
