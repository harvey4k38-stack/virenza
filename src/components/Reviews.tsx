import React from 'react';
import { Star } from 'lucide-react';
import { REVIEWS } from '../data';
import { motion } from 'motion/react';

export default function Reviews() {
  return (
    <section className="py-24 bg-white/[0.02]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter">
            The <span className="chrome-text">VIRENZA</span> Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel p-8 flex flex-col h-full"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < review.rating ? "fill-accent text-accent" : "text-white/10"}
                  />
                ))}
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-6 flex-grow italic">
                "{review.content}"
              </p>
              <div className="flex justify-between items-center mt-auto pt-6 border-t border-white/5">
                <span className="text-xs font-bold uppercase tracking-widest">
                  {review.author}
                </span>
                <span className="text-[10px] text-white/30 uppercase tracking-widest">
                  {review.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
