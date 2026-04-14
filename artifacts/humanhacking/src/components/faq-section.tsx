import { motion } from "framer-motion";

const faqs = [
  {
    question: "How do the neural supplements bypass the blood-brain barrier?",
    answer: "Our proprietary lipid nanoparticle delivery system ensures that active compounds are encapsulated in a nanoscale shell, allowing 94% higher absorption rates across the BBB compared to standard formulations."
  },
  {
    question: "Is this safe for daily administration?",
    answer: "Yes. All our protocols are designed for chronic administration. However, we recommend a 5-day on, 2-day off cycling schedule to prevent receptor downregulation."
  },
  {
    question: "Can I combine multiple protocols?",
    answer: "Most of our formulas are synergistic. However, overlapping stimulant-based compounds should be titrated carefully. Refer to the specific protocol documentation included with your hardware."
  },
  {
    question: "How long until I notice neuroplastic changes?",
    answer: "Acute effects (focus, energy, metabolic shift) are noticeable within 20 minutes. Structural neuroplastic changes and baseline baseline optimizations typically take 14-21 days of consistent protocol adherence."
  }
];

export function FaqSection() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto relative z-10" id="faq">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tighter uppercase font-mono">
          <span className="text-primary mr-2">/</span>
          Data & Inquiries
        </h2>
      </motion.div>

      <div className="space-y-6">
        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-sm group hover:border-primary/50 transition-colors"
          >
            <h3 className="text-lg md:text-xl font-bold text-white mb-4 font-mono group-hover:text-primary transition-colors">
              Q: {faq.question}
            </h3>
            <p className="text-muted-foreground font-sans leading-relaxed">
              <span className="text-primary font-mono mr-2">A:</span>
              {faq.answer}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
