import React from 'react';
import { Product, Review } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronRight, ChevronLeft, Star, Shield, Truck, RotateCcw, Plus, Minus } from 'lucide-react';
import { REVIEWS } from '../data';

interface ProductPageProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  onBack: () => void;
}

export default function ProductPage({ product, onAddToCart, onBack }: ProductPageProps) {
  const [activeImage, setActiveImage] = React.useState(0);
  const [selectedWidth, setSelectedWidth] = React.useState(product.widths[0]);
  const [selectedLength, setSelectedLength] = React.useState(product.lengths[0]);
  const [quantity, setQuantity] = React.useState(1);
  const [activeTab, setActiveTab] = React.useState<'shipping' | 'warranty' | 'returns' | null>('shipping');

  const productReviews = REVIEWS.slice(0, 3); // Mocking reviews for this product

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-[1200px] mx-auto px-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-xs uppercase tracking-widest mb-12 group"
        >
          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Collection
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[4/5] bg-white/5 overflow-hidden relative group">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Simple Zoom Overlay (CSS only) */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="w-full h-full bg-black/10 backdrop-blur-[1px]" />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square bg-white/5 border transition-all ${
                    activeImage === idx ? 'border-accent' : 'border-transparent hover:border-white/20'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col">
            <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
              {product.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold uppercase mb-4 tracking-tighter">
              {product.name}
            </h1>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-2xl font-bold">£{product.price}</span>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-accent text-accent" />
                ))}
              </div>
              <span className="text-[10px] text-white/40 uppercase tracking-widest">
                4.9 (128 Reviews)
              </span>
            </div>

            <p className="text-white/60 text-sm leading-relaxed mb-10">
              {product.description}
            </p>

            <div className="space-y-8 mb-10">
              {/* Width Selector */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 block text-white/40">
                  Select Width
                </label>
                <div className="flex gap-3">
                  {product.widths.map(width => (
                    <button
                      key={width}
                      onClick={() => setSelectedWidth(width)}
                      className={`px-6 py-3 border text-xs uppercase tracking-widest transition-all ${
                        selectedWidth === width 
                          ? 'border-accent bg-accent/10 text-white' 
                          : 'border-white/10 text-white/40 hover:border-white/30'
                      }`}
                    >
                      {width}
                    </button>
                  ))}
                </div>
              </div>

              {/* Length Selector */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 block text-white/40">
                  Select Length
                </label>
                <div className="flex gap-3">
                  {product.lengths.map(length => (
                    <button
                      key={length}
                      onClick={() => setSelectedLength(length)}
                      className={`px-6 py-3 border text-xs uppercase tracking-widest transition-all ${
                        selectedLength === length 
                          ? 'border-accent bg-accent/10 text-white' 
                          : 'border-white/10 text-white/40 hover:border-white/30'
                      }`}
                    >
                      {length}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 block text-white/40">
                  Quantity
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-white/10">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:text-accent transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-12 text-center text-sm font-bold">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:text-accent transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => onAddToCart(product, quantity)}
              className="w-full py-5 chrome-bg uppercase tracking-[0.3em] text-sm font-bold hover:opacity-90 transition-all mb-8"
            >
              Add to Cart
            </button>

            {/* Features List */}
            <div className="grid grid-cols-2 gap-4 mb-12">
              {product.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-white/60">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {feature}
                </div>
              ))}
            </div>

            {/* Collapsible Sections */}
            <div className="border-t border-white/10">
              {[
                { id: 'shipping', label: 'Shipping', icon: Truck, content: 'Free express shipping on all orders over £200. Standard delivery 3-5 business days.' },
                { id: 'warranty', label: 'Lifetime Warranty', icon: Shield, content: 'Every VIRENZA piece is covered by our lifetime warranty against manufacturing defects.' },
                { id: 'returns', label: 'Returns', icon: RotateCcw, content: '30-day no-questions-asked return policy. Items must be in original condition.' }
              ].map((section) => (
                <div key={section.id} className="border-b border-white/10">
                  <button
                    onClick={() => setActiveTab(activeTab === section.id as any ? null : section.id as any)}
                    className="w-full py-6 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <section.icon size={18} className="text-accent" />
                      <span className="text-xs uppercase tracking-[0.2em] font-bold group-hover:text-accent transition-colors">
                        {section.label}
                      </span>
                    </div>
                    <ChevronDown 
                      size={18} 
                      className={`text-white/20 transition-transform duration-300 ${activeTab === section.id ? 'rotate-180' : ''}`} 
                    />
                  </button>
                  <AnimatePresence>
                    {activeTab === section.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-sm text-white/40 leading-relaxed">
                          {section.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="border-t border-white/10 pt-24">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
                Feedback
              </span>
              <h2 className="text-4xl font-bold uppercase tracking-tighter">
                Customer <span className="chrome-text">Reviews</span>
              </h2>
            </div>
            <button className="px-8 py-3 border border-white/10 text-[10px] uppercase tracking-widest font-bold hover:bg-white/5 transition-all">
              Write a Review
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {productReviews.map((review) => (
              <div key={review.id} className="glass-panel p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-white/70 italic mb-6 leading-relaxed">
                  "{review.content}"
                </p>
                <div className="flex justify-between items-center pt-6 border-t border-white/5">
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    {review.author}
                  </span>
                  <span className="text-[10px] text-white/20 uppercase tracking-widest">
                    {review.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
