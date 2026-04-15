import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative pt-16 min-h-[90vh] bg-gradient-to-br from-white via-green-50/30 to-emerald-50/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[85vh] py-16">
          {/* Text content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Science-Backed Wellness
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.05] mb-6 tracking-tight"
            >
              Optimize{" "}
              <span className="text-primary">Every</span>{" "}
              System in Your Body
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-500 leading-relaxed max-w-xl mb-10"
            >
              Premium supplements and recovery tools trusted by athletes, executives, and longevity enthusiasts. Clinically formulated. Third-party tested.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <a href="#performance" className="btn-primary text-base px-8 py-3.5">
                Shop Products
              </a>
              <a href="#trust" className="btn-outline text-base px-8 py-3.5">
                Our Science
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center gap-8 pt-8 border-t border-gray-100"
            >
              {[
                { value: "50K+", label: "Happy Customers" },
                { value: "98%", label: "Satisfaction Rate" },
                { value: "100%", label: "Third-Party Tested" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-[3/4]">
              <img
                src="/images/hero-lifestyle.png"
                alt="Healthy woman holding HumanHacking supplements"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
            </div>

            {/* Floating trust card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-gray-100"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm">Clinically Tested</div>
                <div className="text-xs text-gray-500">All formulas verified</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-gray-100"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-7 h-7 rounded-full bg-primary/20 border-2 border-white" />
                ))}
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm">50,000+ users</div>
                <div className="text-xs text-gray-500">and growing daily</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Category quick-nav */}
      <div className="bg-white border-t border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-gray-100">
            {[
              { label: "Performance", desc: "Energy & Focus", href: "#performance", icon: "⚡" },
              { label: "Recovery", desc: "Sleep & Restore", href: "#recovery", icon: "🌙" },
              { label: "Longevity", desc: "Anti-Aging & Vitality", href: "#longevity", icon: "✦" },
            ].map((cat) => (
              <a
                key={cat.href}
                href={cat.href}
                className="flex items-center gap-3 px-6 py-5 hover:bg-gray-50 transition-colors group"
              >
                <span className="text-2xl">{cat.icon}</span>
                <div>
                  <div className="font-semibold text-gray-900 text-sm group-hover:text-primary transition-colors">
                    {cat.label}
                  </div>
                  <div className="text-xs text-gray-500">{cat.desc}</div>
                </div>
                <svg className="w-4 h-4 text-gray-300 ml-auto group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
