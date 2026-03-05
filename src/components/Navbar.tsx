import React from 'react';
import { ShoppingBag, Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { View } from '../types';

interface NavbarProps {
  currentView: View;
  setView: (view: View) => void;
  cartCount: number;
}

export default function Navbar({ currentView, setView, cartCount }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', view: 'home' as View },
    { name: 'Shop All', view: 'shop' as View },
    { name: 'Tennis Chains', view: 'shop' as View },
    { name: 'Our Craft', view: 'home' as View },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-white hover:text-accent transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <button 
            onClick={() => setView('home')}
            className="text-2xl font-bold tracking-[0.2em] chrome-text uppercase"
          >
            VIRENZA
          </button>

          <div className="hidden lg:flex items-center gap-8 ml-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => {
                  setView(link.view);
                  setIsMenuOpen(false);
                }}
                className={`text-sm uppercase tracking-widest transition-colors hover:text-accent ${
                  currentView === link.view ? 'text-white' : 'text-white/60'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="relative text-white hover:text-accent transition-colors">
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 chrome-bg text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-20 left-0 w-full bg-background border-b border-white/5 px-6 py-8 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => {
                  setView(link.view);
                  setIsMenuOpen(false);
                }}
                className="text-lg uppercase tracking-[0.2em] flex items-center justify-between group"
              >
                <span className={currentView === link.view ? 'text-white' : 'text-white/60'}>
                  {link.name}
                </span>
                <ChevronRight size={20} className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
