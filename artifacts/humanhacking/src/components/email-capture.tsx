import { useState } from "react";
import { motion } from "framer-motion";

export function EmailCapture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section id="email-capture" className="py-24 bg-gradient-to-br from-primary via-emerald-700 to-green-800 scroll-mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/15 text-white/90 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" />
            Early Access — Limited Spots
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Join 50,000+ people who are
            <br />
            <span className="text-white/80">optimizing their bodies</span>
          </h2>

          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
            Get early access to new products, exclusive member pricing, and science-backed wellness content delivered to your inbox.
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/15 backdrop-blur-sm rounded-2xl px-8 py-10 border border-white/25"
            >
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-white font-bold text-xl mb-2">You're in!</h3>
              <p className="text-white/70">Check your inbox for a confirmation and your welcome discount.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 px-5 py-4 rounded-full bg-white/15 border border-white/25 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 focus:bg-white/20 transition-all"
                data-testid="email-input"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-white text-primary font-semibold rounded-full hover:bg-white/90 transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-lg whitespace-nowrap"
                data-testid="email-submit"
              >
                Get Early Access
              </button>
            </form>
          )}

          <p className="text-white/50 text-xs mt-5">
            No spam, ever. Unsubscribe anytime. We respect your privacy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
