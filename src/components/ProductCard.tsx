import React from 'react';
import { Product } from '../types';
import { motion } from 'motion/react';
import { ShoppingCart, Plus } from 'lucide-react';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onClick: (product: Product) => void;
  onAddToCart: (e: React.MouseEvent, product: Product) => void;
}

export default function ProductCard({ product, onClick, onAddToCart }: ProductCardProps): React.JSX.Element {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group cursor-pointer"
      onClick={() => onClick(product)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-white/5 mb-4">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <button
            onClick={(e) => onAddToCart(e, product)}
            className="w-full py-3 chrome-bg uppercase tracking-widest text-xs font-bold flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
            <Plus size={16} />
            Add to Cart
          </button>
        </div>

        {/* Category Tag */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-background/80 backdrop-blur-md text-[10px] uppercase tracking-widest border border-white/10">
            {product.category}
          </span>
        </div>
      </div>

      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sm uppercase tracking-widest mb-1 group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <p className="text-white/40 text-xs uppercase tracking-widest">
            {product.widths[0]} Width
          </p>
        </div>
        <span className="text-sm font-bold">
          £{product.price}
        </span>
      </div>
    </motion.div>
  );
}
