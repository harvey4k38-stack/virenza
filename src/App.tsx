import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Reviews from './components/Reviews';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ShopPage from './components/ShopPage';
import ProductPage from './components/ProductPage';
import { PRODUCTS } from './data';
import { Product, View } from './types';

export default function App() {
  const [view, setView] = React.useState<View>('home');
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);
  const [cartCount, setCartCount] = React.useState(0);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    setCartCount(prev => prev + 1);
  };

  const handleProductPageAddToCart = (product: Product, quantity: number) => {
    setCartCount(prev => prev + quantity);
  };

  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="min-h-screen bg-background text-white selection:bg-accent selection:text-white">
      <Navbar 
        currentView={view} 
        setView={(v) => {
          setView(v);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} 
        cartCount={cartCount} 
      />

      <main>
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Hero onShopClick={() => setView('shop')} />
              
              {/* Featured Products */}
              <section className="py-24 max-w-[1200px] mx-auto px-6">
                <div className="flex justify-between items-end mb-16">
                  <div>
                    <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
                      Curated Selection
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter">
                      Featured <span className="chrome-text">Pieces</span>
                    </h2>
                  </div>
                  <button 
                    onClick={() => setView('shop')}
                    className="hidden md:block text-xs uppercase tracking-widest border-b border-accent pb-1 hover:text-accent transition-colors"
                  >
                    View All Collections
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {featuredProducts.map((product) => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onClick={handleProductClick}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              </section>

              {/* Lifestyle Section */}
              <section className="relative h-[600px] w-full overflow-hidden flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1920"
                  alt="Lifestyle"
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                  referrerPolicy="no-referrer"
                />
                <div className="relative z-10 text-center px-6 max-w-2xl">
                  <h2 className="text-5xl md:text-7xl font-bold uppercase mb-6 tracking-tighter">
                    The <span className="chrome-text">Craft</span> Behind The Shine
                  </h2>
                  <p className="text-white/60 text-lg uppercase tracking-widest leading-relaxed">
                    Every link is hand-inspected. Every stone is precision-set. We don't just make jewellery; we build legacies.
                  </p>
                </div>
              </section>

              <Reviews />
              <Newsletter />
            </motion.div>
          )}

          {view === 'shop' && (
            <motion.div
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ShopPage 
                onProductClick={handleProductClick}
                onAddToCart={handleAddToCart}
              />
              <Newsletter />
            </motion.div>
          )}

          {view === 'product' && selectedProduct && (
            <motion.div
              key="product"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ProductPage 
                product={selectedProduct}
                onAddToCart={handleProductPageAddToCart}
                onBack={() => setView('shop')}
              />
              <Newsletter />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
