import Link from 'next/link';
import { Mail, MapPin, PhoneCall, Heart, Globe, Video, MessageCircle, CreditCard, Banknote, Smartphone } from 'lucide-react';

const navigation = {
  shop: [
    { name: 'Ayurvedic Hair Oil', href: '/product' },
    { name: 'Bundles & Deals', href: '/shop/bundles' },
    { name: 'New Arrivals', href: '/shop/new' },
  ],
  company: [
    { name: 'Our Story', href: '/about' },
    { name: 'Ingredients', href: '/ingredients' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/legal/privacy' },
    { name: 'Terms of Service', href: '/legal/terms' },
    { name: 'Shipping Policy', href: '/legal/shipping' },
    { name: 'Refund Policy', href: '/legal/refund' },
  ],
};

const socialLinks = [
  { icon: Globe, label: 'Instagram', href: 'https://instagram.com/divyveda' },
  { icon: Video, label: 'YouTube', href: 'https://youtube.com/@divyveda' },
  { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/91XXXXXXXXXX' },
];

const paymentMethods = [
  { icon: Smartphone, label: 'UPI' },
  { icon: Banknote, label: 'COD' },
  { icon: CreditCard, label: 'Razorpay' },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-cream pt-20 pb-10 border-t-4 border-gold/30">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-12">
        {/* Main Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 flex flex-col space-y-6">
            <Link href="/" className="flex flex-col items-start leading-tight">
              <span className="text-3xl font-heading font-black tracking-tighter text-white">DIVY VEDA</span>
              <span className="text-[11px] uppercase text-gold font-bold tracking-widest -mt-1">Ayurvedic Wisdom</span>
            </Link>
            <p className="text-sand/70 text-sm leading-relaxed font-normal">
              Handcrafted with love and 20+ years of traditional Ayurvedic knowledge. 
              Pure, 100% natural hair oil from farm to bottle.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              {socialLinks.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 bg-white/10 hover:bg-gold transition-colors duration-300 rounded-full flex items-center justify-center text-white"
                >
                  <s.icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-white font-heading font-bold text-base border-b border-gold/25 pb-2">Shop</h3>
            <ul className="space-y-2">
              {navigation.shop.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sand/60 hover:text-gold text-sm transition-colors duration-200">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-white font-heading font-bold text-base border-b border-gold/25 pb-2">Brand</h3>
            <ul className="space-y-2">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sand/60 hover:text-gold text-sm transition-colors duration-200">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1 flex flex-col space-y-5">
            <h3 className="text-white font-heading font-bold text-base border-b border-gold/25 pb-2">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-gold flex-shrink-0 mt-0.5" size={16} />
                <address className="not-italic text-sand/60 text-sm leading-relaxed">
                  Village Bahadurgadh, Palitana,<br />Dist. Bhavnagar, Gujarat
                </address>
              </li>
              <li className="flex items-center gap-3">
                <PhoneCall className="text-gold flex-shrink-0" size={16} />
                <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="text-sand/60 text-sm hover:text-gold transition-colors">
                  WhatsApp: +91 XXXXXXXXXX
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-gold flex-shrink-0" size={16} />
                <a href="mailto:contact@divyveda.com" className="text-sand/60 text-sm hover:text-gold transition-colors">
                  contact@divyveda.com
                </a>
              </li>
            </ul>

            {/* Payment methods */}
            <div className="pt-2">
              <p className="text-sand/40 text-xs uppercase tracking-widest font-bold mb-3">We Accept</p>
              <div className="flex gap-3">
                {paymentMethods.map((m) => (
                  <div key={m.label} className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 rounded-lg">
                    <m.icon size={14} className="text-gold" />
                    <span className="text-white text-[10px] font-bold">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-sand/40 gap-4">
          <p>© {new Date().getFullYear()} Divy Veda. All Rights Reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Made with</span>
            <Heart size={12} className="text-gold fill-gold" />
            <span>by Divy Veda Family</span>
          </div>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {navigation.legal.slice(0, 3).map((item) => (
              <Link key={item.name} href={item.href} className="hover:text-gold transition-colors">{item.name}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
