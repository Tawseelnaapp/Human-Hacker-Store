import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="py-32 px-6 md:px-12 relative z-10 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 mix-blend-screen pointer-events-none" />
      
      {/* Grid lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(0,163,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,163,255,1) 1px, transparent 1px)', 
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)'
        }} 
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 font-mono text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            WARNING: SYSTEM OVERRIDE
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white uppercase tracking-tighter leading-tight font-mono">
            Do Not Accept <br/> Factory Settings
          </h2>
          
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Your biology is a platform. Upgrade your hardware. Update your software. Initialize your optimization protocol today.
          </p>

          <a 
            href="#products"
            className="inline-block px-10 py-5 bg-primary text-black font-bold uppercase tracking-widest font-mono hover:bg-white transition-all duration-300 border border-primary glow-blue-intense"
          >
            Access The Lab
          </a>
        </motion.div>
      </div>
    </section>
  );
}
