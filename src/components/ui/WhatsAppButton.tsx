'use client';

import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <Link
      href="https://wa.me/917016262369?text=Hi! I'm interested in Divy Veda Ayurvedic Hair Oil."
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#25D366] text-white pl-5 pr-6 py-4 rounded-full shadow-2xl shadow-[#25D366]/40 hover:scale-105 hover:shadow-[#25D366]/60 transition-all duration-300 group"
    >
      <MessageCircle size={24} className="flex-shrink-0" />
      <span className="text-sm font-black uppercase tracking-widest hidden sm:block">
        Order on WhatsApp
      </span>
    </Link>
  );
}
