'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  ShoppingCart,
  Leaf,
  ShieldCheck,
  Zap,
  Plus,
  Minus,
  CheckCircle2,
  ArrowRight,
  Droplets,
  Waves,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';

/* ─── Data ─────────────────────────────────────────── */
const sizes = [
  { label: '100ml', price: 399, mrp: 549 },
  { label: '200ml', price: 699, mrp: 999 },
  { label: '500ml', price: 1499, mrp: 2199 },
];

const features = [
  'No Mineral Oils or Parabens',
  'Traditional 21-Day Infusion Process',
  'Dermatologically Tested',
  'Suitable for All Hair Types',
];

const ingredients = [
  { name: 'Bhringraj', desc: 'King of herbs — activates follicles and reduces fall.', icon: Leaf },
  { name: 'Amla', desc: 'Rich in Vitamin C — strengthens roots & adds shine.', icon: ShieldCheck },
  { name: 'Black Sesame Oil', desc: 'Deep carrier oil — penetrates shaft to nourish from within.', icon: Droplets },
  { name: 'Hibiscus', desc: 'Natural conditioner — prevents split ends and dryness.', icon: Waves },
  { name: 'Neem', desc: 'Scalp purifier — antifungal, controls dandruff.', icon: Zap },
  { name: 'Brahmi', desc: 'Stress buster — reduces hair fall linked to anxiety.', icon: ShieldCheck },
];

const reviews = [
  { name: 'Priya S.', location: 'Mumbai', stars: 5, text: 'Incredible oil — my hair fall reduced by 70% in 6 weeks!', date: 'Feb 2026' },
  { name: 'Kavita P.', location: 'Ahmedabad', stars: 5, text: 'Finally a natural oil that actually delivers. Pure and potent.', date: 'Jan 2026' },
  { name: 'Rekha D.', location: 'Surat', stars: 5, text: 'My scalp feels nourished and my hair has so much more volume.', date: 'Mar 2026' },
];

const usageSteps = [
  { step: '01', title: 'Warm the Oil', desc: 'Place bottle in warm water for 2–3 min to activate herbal compounds.' },
  { step: '02', title: 'Massage Gently', desc: 'Apply to scalp in circular motions for 10–15 minutes.' },
  { step: '03', title: 'Leave Overnight', desc: 'For best results, leave for 2+ hours or overnight. Repeat 3x per week.' },
];

const faqs = [
  { q: 'Is this oil suitable for all hair types?', a: 'Yes! Divy Veda is formulated to work beautifully with all hair types — straight, wavy, curly, dry, or oily. The natural herbs balance sebum production to suit your unique needs.' },
  { q: 'How long does one bottle last?', a: 'A 100ml bottle typically lasts 3–4 weeks using 3x per week. The 200ml bottle lasts 6–8 weeks and offers the best value.' },
  { q: 'When will I see results?', a: 'Most customers notice reduced hair fall within 2–4 weeks. Significant new growth and thickness improvement is typically visible after 6–8 weeks of consistent use.' },
  { q: 'Is this safe for daily use?', a: 'Yes, it is safe for daily use as it contains no harsh chemicals. However, for maximum potency we recommend 3 times per week to allow the herbs to fully absorb.' },
  { q: 'Do you offer Cash on Delivery (COD)?', a: 'Absolutely! We offer COD across India. We also accept UPI, credit/debit cards, and Razorpay for online payments.' },
  { q: 'How should I store the oil?', a: 'Store in a cool, dry place away from direct sunlight. The natural oils are best used within 12 months of purchase. No refrigeration needed.' },
];

const tabs = ['description', 'ingredients', 'usage', 'reviews'];
const tabLabels: Record<string, string> = {
  description: 'The Experience',
  ingredients: 'Pure Ingredients',
  usage: 'How to Use',
  reviews: 'Reviews',
};

/* ─── Component ─────────────────────────────────────── */
export default function ProductPage() {
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [activeImg, setActiveImg] = useState(0);

  const current = sizes[selectedSize];
  const discount = Math.round(((current.mrp - current.price) / current.mrp) * 100);

  const galleryImages = [
    '/images/hero.png',
    '/images/story.png',
    '/images/ingredients.png',
    '/images/hero.png',
  ];

  return (
    <div className="bg-cream pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* ─── Breadcrumb ─── */}
        <nav className="flex gap-2 text-xs font-bold uppercase tracking-widest text-sage mb-8">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <span className="text-charcoal/50">Ayurvedic Hair Oil</span>
        </nav>

        {/* ─── Main Product Grid ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-24">

          {/* Gallery */}
          <div className="space-y-4 sticky top-28">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl bg-white border-8 border-white group"
            >
              <Image
                src={galleryImages[activeImg]}
                alt="Divy Veda Ayurvedic Hair Oil"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-5 left-5 bg-gold text-forest font-black text-xs px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">
                Best Seller
              </div>
              <div className="absolute top-5 right-5 bg-forest text-white font-black text-xs px-4 py-2 rounded-full uppercase tracking-widest shadow-lg">
                Save {discount}%
              </div>
            </motion.div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {galleryImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`relative aspect-square rounded-xl overflow-hidden border-3 transition-all duration-200 ${
                    activeImg === i ? 'border-gold shadow-lg shadow-gold/20' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Gallery ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 25vw, 12vw"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-6"
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-heading font-black text-forest leading-tight tracking-tighter mb-2">
                Divy Veda Ayurvedic Hair Oil
              </h1>
              <p className="text-sage font-medium italic text-lg">
                Pure Herbal | 20+ Years Formula | No Chemicals
              </p>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-3">
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < 5 ? 'currentColor' : 'none'} />
                ))}
              </div>
              <span className="text-sm font-bold text-charcoal/40 uppercase tracking-widest">4.8 / 5 (128 Reviews)</span>
            </div>

            {/* Size selector */}
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-charcoal/50 mb-3">Select Size</p>
              <div className="flex gap-3">
                {sizes.map((s, i) => (
                  <button
                    key={s.label}
                    onClick={() => setSelectedSize(i)}
                    className={`flex-1 py-3 rounded-xl font-black text-sm border-2 transition-all duration-200 ${
                      selectedSize === i
                        ? 'border-forest bg-forest text-white shadow-lg'
                        : 'border-sand bg-white text-charcoal hover:border-forest'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4">
              <span className="text-5xl font-heading font-black text-forest">₹{current.price}</span>
              <span className="text-2xl text-charcoal/30 line-through font-bold">₹{current.mrp}</span>
              <span className="px-3 py-1 bg-gold/15 text-gold rounded-full text-sm font-black uppercase tracking-tight italic">
                Save {discount}%
              </span>
            </div>

            {/* Features */}
            <div className="space-y-2.5">
              {features.map((f) => (
                <div key={f} className="flex items-center gap-3 text-charcoal/70 font-medium text-sm">
                  <CheckCircle2 className="text-gold flex-shrink-0" size={18} />
                  <span>{f}</span>
                </div>
              ))}
            </div>

            {/* Quantity + Buttons */}
            <div className="space-y-4 pt-2">
              {/* Qty */}
              <div className="flex items-center gap-4">
                <p className="text-xs font-black uppercase tracking-widest text-charcoal/50">Qty</p>
                <div className="flex items-center bg-white border border-sand rounded-full overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 hover:text-gold transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-10 text-center font-black text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 hover:text-gold transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <button className="w-full h-16 bg-forest text-white rounded-full font-black uppercase tracking-widest text-sm flex items-center justify-center gap-4 hover:bg-sage transition-all shadow-xl group">
                <ShoppingCart size={20} />
                <span>Add to Cart — ₹{current.price * quantity}</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Buy Now */}
              <Link
                href="/checkout"
                className="w-full h-16 bg-gold text-forest rounded-full font-black uppercase tracking-widest text-sm flex items-center justify-center hover:scale-[1.02] hover:shadow-xl hover:shadow-gold/20 transition-all"
              >
                Buy Now — Direct Checkout
              </Link>

              {/* WhatsApp Order */}
              <a
                href={`https://wa.me/91XXXXXXXXXX?text=Hi! I want to order ${quantity} x Divy Veda Hair Oil (${current.label})`}
                target="_blank"
                rel="noreferrer"
                className="w-full h-14 bg-[#25D366] text-white rounded-full font-black text-sm flex items-center justify-center gap-3 hover:opacity-90 transition-opacity"
              >
                <MessageCircle size={20} />
                Order on WhatsApp
              </a>
            </div>

            {/* Trust Strip */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: Leaf, l: '100% Vegan' },
                { icon: ShieldCheck, l: 'Cruelty Free' },
                { icon: Zap, l: 'Fast Delivery' },
              ].map(({ icon: Icon, l }) => (
                <div key={l} className="flex flex-col items-center gap-1.5 p-4 bg-sand/50 rounded-2xl border border-sand text-xs font-black uppercase tracking-tight text-sage text-center">
                  <Icon size={16} className="text-gold" />
                  <span>{l}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ─── Product Detail Tabs ─── */}
        <div className="mb-24">
          {/* Tab Nav */}
          <div className="flex flex-wrap border-b-2 border-sand mb-12 gap-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 text-xs font-black tracking-[0.15em] uppercase transition-all relative ${
                  activeTab === tab ? 'text-forest' : 'text-charcoal/30 hover:text-charcoal/60'
                }`}
              >
                {tabLabels[tab]}
                {activeTab === tab && (
                  <motion.div layoutId="tabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold" />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Description */}
            {activeTab === 'description' && (
              <motion.div
                key="desc"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
              >
                <div className="space-y-6 text-charcoal/75 text-lg leading-relaxed">
                  <h3 className="text-3xl font-heading font-black text-forest">Small Batch. High Potency.</h3>
                  <p>
                    Each bottle of Divy Veda is the result of a <strong>21-day slow infusion process</strong> — 
                    where hand-picked herbs are steeped in cold-pressed black sesame oil over three weeks to 
                    maximize the transfer of phytonutrients into every drop.
                  </p>
                  <p>
                    Unlike commercial oils that use solvent extraction or heat-press methods, we use only 
                    cold-pressing and traditional clay-pot infusion — preserving the full potency of Bhringraj, 
                    Amla, and every other ingredient.
                  </p>
                  <p>
                    The result: a rich, aromatic, deeply nourishing oil that you can smell the difference in and 
                    feel working from the very first application.
                  </p>
                </div>
                <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                  <Image src="/images/story.png" alt="Handcrafted Process" fill sizes="50vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-forest/40 to-transparent" />
                </div>
              </motion.div>
            )}

            {/* Ingredients */}
            {activeTab === 'ingredients' && (
              <motion.div
                key="ingr"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                  {ingredients.map((item) => (
                    <div key={item.name} className="bg-white p-8 rounded-3xl shadow-lg border border-sand/50 hover:border-gold/40 transition-colors">
                      <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-5 text-gold">
                        <item.icon size={22} />
                      </div>
                      <h4 className="text-xl font-heading font-black text-forest mb-2">{item.name}</h4>
                      <p className="text-sm text-charcoal/55 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="relative aspect-[3/1] rounded-3xl overflow-hidden shadow-xl">
                  <Image src="/images/ingredients.png" alt="Herbal Ingredients Flatlay" fill sizes="100vw" className="object-cover" />
                </div>
              </motion.div>
            )}

            {/* Usage */}
            {activeTab === 'usage' && (
              <motion.div
                key="usage"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-10"
              >
                {usageSteps.map((s) => (
                  <div key={s.step} className="flex flex-col gap-4">
                    <div className="text-7xl font-heading font-black text-gold/20">{s.step}</div>
                    <h4 className="text-2xl font-heading font-black text-forest">{s.title}</h4>
                    <p className="text-charcoal/60 leading-relaxed font-medium text-sm">{s.desc}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Reviews */}
            {activeTab === 'reviews' && (
              <motion.div
                key="reviews"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              >
                {/* Rating summary */}
                <div className="flex items-center gap-8 mb-10 p-8 bg-white rounded-3xl shadow-sm border border-sand/50">
                  <div className="text-center">
                    <p className="text-7xl font-heading font-black text-forest">4.8</p>
                    <div className="flex justify-center text-gold mt-2">
                      {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                    </div>
                    <p className="text-charcoal/40 text-sm mt-1">128 reviews</p>
                  </div>
                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((n) => (
                      <div key={n} className="flex items-center gap-3">
                        <span className="text-xs font-bold text-charcoal/50 w-4">{n}★</span>
                        <div className="flex-1 h-2 bg-sand rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gold rounded-full"
                            style={{ width: n === 5 ? '85%' : n === 4 ? '10%' : '3%' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Review cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {reviews.map((r) => (
                    <div key={r.name} className="bg-white p-8 rounded-3xl shadow-sm border border-sand/50">
                      <div className="flex text-gold mb-4">
                        {[...Array(r.stars)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                      </div>
                      <p className="text-charcoal/70 text-sm leading-relaxed font-medium italic mb-6">"{r.text}"</p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-forest flex items-center justify-center text-white font-black text-sm">
                          {r.name[0]}
                        </div>
                        <div>
                          <p className="font-bold text-forest text-sm">{r.name}</p>
                          <p className="text-charcoal/35 text-xs">{r.location} · {r.date}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ─── FAQ Accordion ─── */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-gold font-black uppercase tracking-widest text-xs">Got Questions?</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-heading font-black text-forest tracking-tighter">
              Frequently Asked <span className="text-gold italic font-medium">Questions</span>
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={false}
                className="bg-white rounded-2xl border border-sand/50 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                  className="w-full flex items-center justify-between px-8 py-6 text-left"
                >
                  <span className="font-heading font-black text-forest text-base md:text-lg pr-4">{faq.q}</span>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 text-gold transition-transform duration-300 ${openFAQ === i ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openFAQ === i && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-8 pb-6 text-charcoal/65 font-medium leading-relaxed text-sm">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}