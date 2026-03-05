import React from 'react';
import { motion } from 'motion/react';
interface HeroProps {
  onShopClick: () => void;
}

export default function Hero({ onShopClick }: HeroProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1611085583191-a3b1588d3541?auto=format&fit=crop&q=80&w=1920"
          alt="VIRENZA Hero"
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="text-accent font-bold tracking-[0.3em] uppercase text-sm mb-4 block">
            The New Standard
          </span>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            Built with <br />
            <span className="chrome-text">Intent.</span>
          </h1>
          <p className="text-xl text-white/70 mb-10 max-w-lg leading-relaxed">
            Made to last. Designed to stand out. Precision-engineered men's jewellery for the modern minimalist.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onShopClick}
              className="px-10 py-4 chrome-bg uppercase tracking-[0.2em] text-sm font-bold hover:opacity-90 transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              Shop Tennis Chains
            </button>
            <button
              className="px-10 py-4 border border-white/20 text-white uppercase tracking-[0.2em] text-sm font-bold hover:bg-white/5 transition-all"
            >
              Discover the Craft
            </button>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <div className="w-[1px] h-12 bg-white" />
      </motion.div>
    </section>
  );
}
