import React from 'react';
import { Send } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription
    alert('Thank you for joining the VIRENZA collective.');
    setEmail('');
  };

  return (
    <section className="py-24 border-t border-white/5">
      <div className="max-w-[800px] mx-auto px-6 text-center">
        <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
          Newsletter
        </span>
        <h2 className="text-4xl md:text-5xl font-bold uppercase mb-6">
          Join the <span className="chrome-text">Collective</span>
        </h2>
        <p className="text-white/60 mb-10 leading-relaxed">
          Receive exclusive access to new drops, limited editions, and the craft behind our collections.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ENTER YOUR EMAIL"
            required
            className="flex-grow bg-white/5 border border-white/10 px-6 py-4 text-sm tracking-widest focus:outline-none focus:border-accent transition-colors uppercase"
          />
          <button
            type="submit"
            className="px-10 py-4 chrome-bg uppercase tracking-[0.2em] text-sm font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2"
          >
            Subscribe
            <Send size={16} />
          </button>
        </form>
        <p className="mt-6 text-[10px] text-white/20 uppercase tracking-[0.2em]">
          By subscribing you agree to our privacy policy.
        </p>
      </div>
    </section>
  );
}
