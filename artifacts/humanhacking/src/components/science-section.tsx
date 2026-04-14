import { motion } from "framer-motion";

export function ScienceSection() {
  const specs = [
    { label: "Purity", value: "99.9%" },
    { label: "Bioavailability", value: "MAX" },
    { label: "Testing", value: "3rd Party" },
    { label: "Format", value: "Neural/Digest" },
  ];

  return (
    <section id="science" className="py-24 px-6 md:px-12 relative border-y border-white/5 bg-black/50">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        <div className="w-full lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tighter uppercase font-mono">
              <span className="text-primary mr-2">/</span>
              The Protocol
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed font-sans">
              We do not believe in wellness. We believe in performance. Every compound in our inventory is synthesized for maximum systemic impact, bypassing traditional metabolic bottlenecks to deliver active ingredients directly where they are required.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {specs.map((spec, i) => (
                <div key={i} className="p-4 border border-white/10 bg-white/5 rounded-sm backdrop-blur-sm">
                  <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider mb-1">{spec.label}</div>
                  <div className="text-xl font-bold text-primary font-mono">{spec.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="w-full lg:w-1/2 relative h-[400px] flex items-center justify-center">
           {/* Abstract Data Visualization */}
           <motion.div 
             initial={{ opacity: 0, scale: 0.8 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1 }}
             className="relative w-full h-full max-w-[400px] border border-primary/20 bg-primary/5 rounded-full flex items-center justify-center overflow-hidden backdrop-blur-md"
           >
             <div className="absolute inset-0 flex items-center justify-center opacity-30">
               {/* Decorative grid */}
               <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(rgba(0,163,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,163,255,0.2) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
             </div>
             
             {/* Center core */}
             <div className="relative z-10 w-32 h-32 rounded-full border border-primary bg-black/80 flex items-center justify-center glow-blue">
               <div className="w-24 h-24 rounded-full bg-primary/20 animate-pulse flex items-center justify-center">
                 <div className="text-primary font-mono text-sm text-center uppercase leading-tight">Core<br/>Active</div>
               </div>
             </div>

             {/* Orbiting nodes */}
             {[0, 1, 2].map((i) => (
               <motion.div
                 key={i}
                 className="absolute top-1/2 left-1/2 w-[250px] h-[250px] -ml-[125px] -mt-[125px] rounded-full border border-primary/30 border-dashed"
                 animate={{ rotate: 360 }}
                 transition={{ duration: 15 + i * 5, repeat: Infinity, ease: "linear", delay: i * 2 }}
               >
                 <div className="absolute top-0 left-1/2 w-3 h-3 -ml-1.5 -mt-1.5 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
               </motion.div>
             ))}
           </motion.div>
        </div>

      </div>
    </section>
  );
}
