import React from 'react';
import { PRODUCTS } from '../data';
import ProductCard from './ProductCard';
import { Product } from '../types';
import { motion } from 'motion/react';
import { Filter, ChevronDown } from 'lucide-react';

interface ShopPageProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (e: React.MouseEvent, product: Product) => void;
}

export default function ShopPage({ onProductClick, onAddToCart }: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const categories = ['All', 'Tennis Chains', 'Links', 'Bracelets', 'Chains'];

  const filteredProducts = selectedCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div>
            <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
              Collections
            </span>
            <h1 className="text-5xl md:text-6xl font-bold uppercase tracking-tighter">
              Shop <span className="chrome-text">All</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4 border-b border-white/10 pb-2 w-full md:w-auto">
            <Filter size={16} className="text-white/40" />
            <div className="flex gap-6 overflow-x-auto no-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs uppercase tracking-widest whitespace-nowrap transition-colors ${
                    selectedCategory === cat ? 'text-accent font-bold' : 'text-white/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <ProductCard
                product={product}
                onClick={onProductClick}
                onAddToCart={onAddToCart}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
