'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, MapPin, Sprout, ShieldCheck, Leaf, Quote, Star, Sparkles } from 'lucide-react';

const values = [
  { icon: Leaf, title: 'Natural', desc: '100% pure, plant-based ingredients — no synthetics, ever.' },
  { icon: Heart, title: 'Honest', desc: 'Zero marketing gimmicks. Every claim is backed by tradition and results.' },
  { icon: Sprout, title: 'Handmade', desc: 'Small-batch seasonal production. No factories — just skilled hands.' },
  { icon: ShieldCheck, title: 'Affordable', desc: "Premium quality shouldn't cost a fortune. We keep it fair." },
];

const process = [
  { step: '01', title: 'Seasonal Herb Harvesting', desc: 'Every herb is hand-picked at the peak of its potency cycle. Bhringraj in monsoon, Amla at winter onset — timing matters deeply in Ayurveda.' },
  { step: '02', title: 'Sun-Drying & Cleaning', desc: 'Harvested herbs are carefully sun-dried over 7–10 days to remove excess moisture without destroying active compounds.' },
  { step: '03', title: '21-Day Cold Infusion', desc: 'Dried herbs are slowly immersed in cold-pressed Black Sesame Oil in traditional clay pots for 21 days — the Ayurvedic minimum for full potency transfer.' },
  { step: '04', title: 'Filtering & Bottling', desc: 'The infused oil is naturally filtered through muslin cloth and bottled in dark amber glass to preserve freshness without any preservatives.' },
];

const gallery = [
  { src: '/images/story.png', caption: 'Hand-picking Bhringraj from the farm' },
  { src: '/images/ingredients.png', caption: 'Freshly harvested herbs' },
  { src: '/images/hero.png', caption: 'Traditional oil infusion process' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.7 } }),
};

export default function AboutPage() {
  return (
    <div className="bg-cream">

      {/* ─── Hero Banner ─── */}
      <section className="relative min-h-[60vh] flex items-end pb-16 pt-40 overflow-hidden bg-forest">
        <div className="absolute inset-0 opacity-20">
          <Image src="/images/story.png" alt="Palitana farm" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-forest/80 via-forest/60 to-forest" />
        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <span className="text-gold font-black uppercase tracking-widest text-xs">Our Heritage</span>
            <h1 className="mt-4 text-5xl md:text-8xl font-heading font-black text-white leading-[0.9] tracking-tighter">
              Behind Every Drop —<br />
              <span className="text-gold italic font-medium">A Story of 20 Years</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ─── Father's Journey ─── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <span className="text-gold font-black uppercase tracking-widest text-xs">The Beginning</span>
                <h2 className="mt-4 text-4xl md:text-6xl font-heading font-black text-forest leading-tight tracking-tighter">
                  A Farmer's Gift <br />
                  <span className="text-gold italic font-medium">to His Family</span>
                </h2>
              </div>
              <div className="space-y-5 text-charcoal/75 text-lg leading-relaxed font-medium">
                <p>
                  My father never set out to start a company. He set out to heal his daughter's hair. 
                  Growing up in the small farming village of Gheti, Palitana, he watched his family struggle 
                  with severe hair loss due to hard water and poor nutrition.
                </p>
                <p>
                  With over two decades of deep knowledge in Ayurvedic farming — cultivating Bhringraj, 
                  Amla, Neem and Hibiscus on his own land — he began experimenting. Late nights by oil lamps, 
                  clay pots, ancient palm-leaf manuscripts passed down from his grandfather.
                </p>
                <p>
                  After three years of refining the formula, the results were undeniable. Family members, 
                  then neighbors, then distant relatives — everyone wanted the oil. That's when we knew this 
                  wasn't just a family recipe anymore.
                </p>
              </div>

              <div className="p-8 bg-forest text-white rounded-[2.5rem] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 -rotate-45 transform translate-x-12 -translate-y-12" />
                <Quote className="text-gold/30 absolute -top-2 -right-2" size={80} />
                <p className="text-xl font-heading italic font-medium leading-relaxed mb-6 z-10 relative">
                  "I never made it to sell. I made it so my children would have strong, beautiful hair — 
                  the way nature intended. Everything else followed naturally."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-1 bg-gold" />
                  <span className="text-gold font-black uppercase tracking-widest text-xs">— The Founder, Palitana</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative h-[580px] md:h-[720px] group"
            >
              <div className="absolute -inset-4 border-2 border-gold/20 rounded-[3.5rem] -rotate-2 group-hover:rotate-0 transition-transform duration-700" />
              <Image
                src="/images/story.png"
                alt="Founder preparing Ayurvedic hair oil"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover rounded-[3rem] shadow-2xl"
              />
              <div className="absolute bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-2xl max-w-xs border border-sand hidden md:block">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin size={18} className="text-gold" />
                  <span className="font-heading font-black text-forest">Palitana, Bhavnagar</span>
                </div>
                <p className="text-charcoal/55 text-sm">The birthplace of Divy Veda, in the sacred soil of Gujarat.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Oil Making Process ─── */}
      <section className="py-24 bg-forest">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-gold font-black uppercase tracking-widest text-xs">Traditional Method</span>
            <h2 className="mt-4 text-4xl md:text-6xl font-heading font-black text-white tracking-tighter">
              How We Make <span className="text-gold italic font-medium">Every Bottle</span>
            </h2>
            <p className="mt-6 text-sand/60 text-lg max-w-2xl mx-auto font-medium">
              A 21-day Ayurvedic infusion process — unchanged from what our ancestors practiced 5,000 years ago.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="p-10 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all"
              >
                <div className="text-6xl font-heading font-black text-gold/20 mb-4">{p.step}</div>
                <h3 className="text-2xl font-heading font-black text-white mb-3">{p.title}</h3>
                <p className="text-sand/60 leading-relaxed font-medium text-sm">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Farm Sourcing ─── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96 md:h-[500px]"
            >
              <Image
                src="/images/ingredients.png"
                alt="Freshly sourced herbs from the farm"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover rounded-[3rem] shadow-2xl"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <span className="text-gold font-black uppercase tracking-widest text-xs">Farm to Bottle</span>
                <h2 className="mt-4 text-4xl md:text-5xl font-heading font-black text-forest tracking-tighter leading-tight">
                  Our Ingredients Come <br />
                  <span className="text-gold italic font-medium">From Our Own Fields</span>
                </h2>
              </div>
              <div className="space-y-4 text-charcoal/70 text-lg leading-relaxed font-medium">
                <p>
                  Unlike most brands that source ingredients from bulk suppliers, every herb in Divy Veda 
                  is grown on our family's 12-acre farm in Palitana — or wild-harvested from trusted forest 
                  areas during the right season.
                </p>
                <p>
                  This means zero pesticides, no chemical fertilizers, and complete traceability from seed 
                  to your bottle. When you buy Divy Veda, you know exactly where your oil comes from.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { n: '12', l: 'Acres of Farmland' },
                  { n: '20+', l: 'Years of Cultivation' },
                  { n: '12', l: 'Herbs Used' },
                  { n: '0', l: 'Synthetic Chemicals' },
                ].map((s) => (
                  <div key={s.l} className="p-5 bg-sand/50 rounded-2xl border border-sand">
                    <p className="text-3xl font-heading font-black text-forest">{s.n}</p>
                    <p className="text-xs font-bold text-gold uppercase tracking-widest mt-1">{s.l}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Mission Statement ─── */}
      <section className="py-24 bg-gold/10 border-y border-gold/20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Sparkles className="text-gold mx-auto mb-8" size={48} />
            <h2 className="text-3xl md:text-5xl font-heading font-black text-forest tracking-tighter leading-tight">
              Our Mission
            </h2>
            <p className="mt-8 text-2xl md:text-3xl font-heading italic text-charcoal/70 leading-relaxed">
              "Bring nature's purest healing to every Indian home — affordable, authentic, and untouched by chemicals."
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── Values ─── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-gold font-black uppercase tracking-widest text-xs">What We Stand For</span>
            <h2 className="mt-4 text-4xl md:text-6xl font-heading font-black text-forest tracking-tighter">
              The Divy Veda <span className="text-gold italic font-medium">Values</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 bg-white rounded-3xl border border-sand/50 shadow-sm text-center hover:-translate-y-2 hover:shadow-xl hover:border-gold/30 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-gold/10 group-hover:bg-gold/20 rounded-2xl flex items-center justify-center text-gold mx-auto mb-6 transition-colors">
                  <v.icon size={30} />
                </div>
                <h3 className="text-xl font-heading font-black text-forest mb-3">{v.title}</h3>
                <p className="text-charcoal/55 text-sm leading-relaxed font-medium">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Photo Gallery ─── */}
      <section className="py-16 md:py-24 bg-sand/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-heading font-black text-forest tracking-tighter mb-12 text-center"
          >
            Life at the <span className="text-gold italic font-medium">Farm</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gallery.map((g, i) => (
              <motion.div
                key={g.src}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-xl group"
              >
                <Image
                  src={g.src}
                  alt={g.caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/70 to-transparent" />
                <p className="absolute bottom-5 left-5 right-5 text-white text-sm font-bold">{g.caption}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Star Reviews Strip ─── */}
      <section className="py-16 bg-forest">
        <div className="max-w-3xl mx-auto text-center px-6">
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => <Star key={i} size={28} className="text-gold fill-gold" />)}
          </div>
          <p className="text-white text-xl font-heading font-medium italic mb-2">
            "Rated 4.8/5 by over 128 satisfied customers across India"
          </p>
          <p className="text-sand/50 text-sm font-medium">
            From Mumbai to Surat — real people, real results.
          </p>
        </div>
      </section>
    </div>
  );
}