import { motion } from "framer-motion";

export function TestimonialSection() {
  const logs = [
    {
      subject: "Subject 084",
      role: "Lead Engineer",
      data: "+42% sustained focus duration. Significant reduction in metabolic fatigue. Neural clarity is unprecedented.",
      metric: "Focus Output",
      value: "+42%"
    },
    {
      subject: "Subject 112",
      role: "Quantitative Analyst",
      data: "Sleep architecture fully optimized. REM sleep increased by 35%. Waking state is highly alert without stimulant crash.",
      metric: "REM Sleep",
      value: "+35%"
    },
    {
      subject: "Subject 059",
      role: "Executive Officer",
      data: "Cognitive load capacity has expanded. The Nootropic stack delivers a cold, precise energy that lasts the entire 12-hour work cycle.",
      metric: "Cognitive Load",
      value: "MAX"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 relative z-10 border-y border-white/5 bg-black/40" id="logs">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tighter uppercase font-mono">
            <span className="text-primary mr-2">/</span>
            Subject Logs
          </h2>
          <p className="text-muted-foreground font-mono">Empirical data from optimized subjects.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {logs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative p-8 border border-white/10 bg-white/5 backdrop-blur-md hover:border-primary/40 transition-colors group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full border-2 border-primary/50 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full border border-primary animate-spin-slow" style={{ borderTopColor: 'transparent' }} />
                </div>
              </div>
              
              <div className="font-mono text-xs text-primary mb-2 uppercase tracking-widest">
                {log.subject}
              </div>
              <div className="font-mono text-sm text-white mb-6 opacity-80 uppercase">
                Role: {log.role}
              </div>
              
              <p className="text-muted-foreground mb-8 leading-relaxed italic">
                "{log.data}"
              </p>

              <div className="flex justify-between items-end border-t border-white/10 pt-4">
                <span className="font-mono text-xs uppercase text-muted-foreground">{log.metric}</span>
                <span className="font-mono text-xl font-bold text-primary">{log.value}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
