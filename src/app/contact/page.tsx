'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageCircle, Clock, Globe, ChevronRight } from 'lucide-react';

const faqLinks = [
  { q: 'Is this safe for all hair types?', href: '/product#faq' },
  { q: 'When will I see results?', href: '/product#faq' },
  { q: 'Do you offer COD?', href: '/product#faq' },
  { q: 'How to use the oil?', href: '/product#faq' },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-cream min-h-screen">
      {/* ─── Hero ─── */}
      <section className="bg-forest pt-40 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_80%,_#b89150_0%,_transparent_50%)]" />
        <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-gold font-black uppercase tracking-widest text-xs">Get in Touch</span>
            <h1 className="mt-6 text-5xl md:text-7xl font-heading font-black text-white leading-tight tracking-tighter">
              We'd Love to <br />
              <span className="text-gold italic font-medium">Hear From You</span>
            </h1>
            <p className="mt-6 text-lg text-sand/70 font-medium max-w-xl mx-auto">
              Ask us anything — from hair concerns to bulk orders. Our family is here to help.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* ─── Left Column: Info ─── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/91XXXXXXXXXX?text=Hi! I have a question about Divy Veda Hair Oil."
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-5 p-8 bg-[#25D366] text-white rounded-3xl shadow-xl hover:scale-[1.02] transition-all group"
            >
              <MessageCircle size={36} className="flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-heading font-black mb-1">Chat on WhatsApp</h3>
                <p className="text-white/80 text-sm font-medium">Fastest response — talk to our founder directly</p>
                <span className="mt-3 inline-flex items-center text-xs font-black uppercase tracking-widest gap-1 border-b border-white/40 pb-0.5">
                  Open WhatsApp <ChevronRight size={14} />
                </span>
              </div>
            </a>

            {/* Contact details */}
            <div className="space-y-5">
              {[
                {
                  icon: MapPin,
                  label: 'Our Location',
                  value: 'Village Gheti, Palitana,\nDist. Bhavnagar, Gujarat — 364270',
                  href: 'https://maps.google.com/?q=Palitana+Bhavnagar+Gujarat',
                },
                {
                  icon: Phone,
                  label: 'Call / WhatsApp',
                  value: '+91 XXXXXXXXXX',
                  href: 'tel:+91XXXXXXXXXX',
                },
                {
                  icon: Mail,
                  label: 'Email Us',
                  value: 'contact@divyveda.com',
                  href: 'mailto:contact@divyveda.com',
                },
                {
                  icon: Globe,
                  label: 'Instagram',
                  value: '@divyveda',
                  href: 'https://instagram.com/divyveda',
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-sand/50 shadow-sm hover:border-gold/40 hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold flex-shrink-0 group-hover:bg-gold group-hover:text-white transition-colors">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-charcoal/40 mb-0.5">{item.label}</p>
                    <p className="text-forest font-bold text-sm whitespace-pre-line">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Business Hours */}
            <div className="p-6 bg-sand/50 rounded-2xl border border-sand">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="text-gold" size={18} />
                <h4 className="font-heading font-black text-forest text-base">Business Hours</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-charcoal/70 font-medium">
                  <span>Monday — Saturday</span>
                  <span className="font-bold text-forest">10 AM – 7 PM</span>
                </div>
                <div className="flex justify-between text-charcoal/70 font-medium">
                  <span>Sunday</span>
                  <span className="font-bold text-charcoal/40">Closed</span>
                </div>
                <div className="flex justify-between text-charcoal/70 font-medium">
                  <span>WhatsApp Replies</span>
                  <span className="font-bold text-forest">Within 2 Hours</span>
                </div>
              </div>
            </div>

            {/* FAQ Quick Links */}
            <div>
              <h4 className="font-heading font-black text-forest text-base mb-3">Quick FAQ</h4>
              <div className="space-y-2">
                {faqLinks.map((f) => (
                  <Link
                    key={f.q}
                    href={f.href}
                    className="flex items-center justify-between p-4 bg-white rounded-xl border border-sand/50 text-sm font-medium text-charcoal/70 hover:text-gold hover:border-gold/30 transition-colors"
                  >
                    <span>{f.q}</span>
                    <ChevronRight size={16} className="text-gold" />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ─── Right Column: Form ─── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-[3rem] shadow-xl border border-sand/30 p-10 md:p-16">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-16 gap-6">
                  <div className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center">
                    <Send size={36} className="text-gold" />
                  </div>
                  <h3 className="text-3xl font-heading font-black text-forest">Message Sent!</h3>
                  <p className="text-charcoal/60 text-lg font-medium max-w-sm">
                    Thank you for reaching out. We'll reply within 24 hours. You can also WhatsApp us for faster assistance.
                  </p>
                  <a
                    href="https://wa.me/91XXXXXXXXXX"
                    target="_blank"
                    rel="noreferrer"
                    className="px-8 py-4 bg-[#25D366] text-white font-black rounded-full uppercase tracking-widest text-sm flex items-center gap-2"
                  >
                    <MessageCircle size={18} />
                    Chat on WhatsApp
                  </a>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-heading font-black text-forest mb-10">Send a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-7">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase font-black tracking-widest text-charcoal/40">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Priya Sharma"
                        className="w-full bg-cream/60 border border-sand/60 rounded-2xl px-6 py-4 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    {/* Phone + Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs uppercase font-black tracking-widest text-charcoal/40">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          className="w-full bg-cream/60 border border-sand/60 rounded-2xl px-6 py-4 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs uppercase font-black tracking-widest text-charcoal/40">Email Address</label>
                        <input
                          type="email"
                          placeholder="priya@example.com"
                          className="w-full bg-cream/60 border border-sand/60 rounded-2xl px-6 py-4 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase font-black tracking-widest text-charcoal/40">Your Message *</label>
                      <textarea
                        rows={6}
                        required
                        placeholder="Tell us your hair concerns, questions about the product, or bulk order enquiries..."
                        className="w-full bg-cream/60 border border-sand/60 rounded-3xl px-6 py-5 text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all resize-none"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full py-5 bg-forest text-white rounded-full font-black uppercase tracking-widest text-sm hover:bg-gold hover:text-forest transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
                    >
                      <Send size={18} />
                      Send Message
                    </button>

                    <p className="text-center text-charcoal/30 text-xs font-medium">
                      Or reach us instantly via WhatsApp for a faster response
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}