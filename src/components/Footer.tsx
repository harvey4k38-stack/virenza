import React from 'react';
import { Instagram, Twitter, Facebook, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background border-t border-white/5 pt-20 pb-10">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold tracking-[0.2em] chrome-text uppercase mb-6">
              VIRENZA
            </h2>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              Precision-engineered men's jewellery. Built with intent, made to last. The new standard in modern masculinity.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-accent hover:border-accent transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-accent hover:border-accent transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-accent hover:border-accent transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] mb-8">Shop</h3>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-white/40 text-sm hover:text-white transition-colors uppercase tracking-widest">Tennis Chains</a></li>
              <li><a href="#" className="text-white/40 text-sm hover:text-white transition-colors uppercase tracking-widest">Cuban Links</a></li>
              <li><a href="#" className="text-white/40 text-sm hover:text-white transition-colors uppercase tracking-widest">Bracelets</a></li>
              <li><a href="#" className="text-white/40 text-sm hover:text-white transition-colors uppercase tracking-widest">New Arrivals</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] mb-8">Support</h3>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-white/40 text-sm hover:text-white transition-colors uppercase tracking-widest">Shipping Policy</a></li>
              <li><a href="#" className="text-white/40 text-sm hover:text-white transition-colors uppercase tracking-widest">Returns & Exchanges</a></li>
              <li><a href="#" className="text-white/40 text-sm hover:text-white transition-colors uppercase tracking-widest">Lifetime Warranty</a></li>
              <li><a href="#" className="text-white/40 text-sm hover:text-white transition-colors uppercase tracking-widest">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] mb-8">Legal</h3>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-white/40 text-sm hover:text-white transition-colors uppercase tracking-widest">Terms of Service</a></li>
              <li><a href="#" className="text-white/40 text-sm hover:text-white transition-colors uppercase tracking-widest">Privacy Policy</a></li>
              <li><a href="#" className="text-white/40 text-sm hover:text-white transition-colors uppercase tracking-widest">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <p className="text-[10px] text-white/20 uppercase tracking-[0.2em]">
            © 2026 VIRENZA JEWELLERY. ALL RIGHTS RESERVED.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[10px] text-white/40 uppercase tracking-[0.2em] hover:text-white transition-colors group"
          >
            Back to top
            <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
