import { motion } from "framer-motion";
import { useShopifyProducts, type ShopifyProduct } from "../hooks/useShopifyProducts";

interface CategoryConfig {
  id: string;
  label: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  accent: string;
  benefits: string[];
  imageLeft?: boolean;
}

const CATEGORIES: CategoryConfig[] = [
  {
    id: "performance",
    label: "Performance",
    tagline: "Unlock Peak Output",
    description: "Fuel your mind and body with precision-formulated supplements designed for sustained energy, mental clarity, and athletic edge — without the crash.",
    image: "/images/category-performance.png",
    imageAlt: "Athletic person training with energy",
    accent: "from-emerald-50 to-green-50",
    benefits: [
      "Clean, crash-free energy that lasts all day",
      "Enhanced focus and mental clarity",
      "Pre-workout optimization and muscle pump",
      "Nootropics stack for peak cognitive output",
    ],
    imageLeft: false,
  },
  {
    id: "recovery",
    label: "Recovery",
    tagline: "Restore. Rebuild. Repeat.",
    description: "Sleep deeper, recover faster, and move without pain. Our recovery line combines sleep aids, muscle repair supplements, and physical therapy tools into one powerful system.",
    image: "/images/category-recovery.png",
    imageAlt: "Person relaxing with recovery tools",
    accent: "from-blue-50 to-indigo-50",
    benefits: [
      "Deep sleep support for full overnight recovery",
      "Muscle recovery supplements with proven ingredients",
      "Back and spine support devices",
      "Professional-grade massage and percussion tools",
    ],
    imageLeft: true,
  },
  {
    id: "longevity",
    label: "Longevity",
    tagline: "Age Slower. Live Better.",
    description: "Invest in your future self with cellular health supplements, anti-aging compounds, and vitality stacks trusted by longevity researchers and biohackers worldwide.",
    image: "/images/category-longevity.png",
    imageAlt: "Vibrant healthy couple enjoying outdoor life",
    accent: "from-amber-50 to-orange-50",
    benefits: [
      "Cellular health and NAD+ precursors",
      "Antioxidant and inflammation support",
      "Hormone-balancing vitamin stacks",
      "Telomere-supporting micro-nutrients",
    ],
    imageLeft: false,
  },
];

function ProductCard({ product }: { product: ShopifyProduct }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="product-card"
    >
      <div className="aspect-square overflow-hidden bg-gray-50">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.imageAlt}
            className="w-full h-full object-cover transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-3xl">💊</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-5">
        <h4 className="font-semibold text-gray-900 text-base mb-1 leading-snug">{product.title}</h4>
        <p className="text-gray-500 text-sm line-clamp-2 mb-4">
          {product.description || "Premium wellness supplement, clinically formulated for optimal results."}
        </p>

        <div className="flex items-center justify-between">
          <span className="font-bold text-gray-900">
            {product.currency === "USD" ? "$" : product.currency}{parseFloat(product.price).toFixed(2)}
          </span>

          {product.checkoutUrl && product.availableForSale ? (
            <a
              href={product.checkoutUrl}
              className="btn-primary text-xs py-2 px-4"
              data-testid={`button-buy-${product.handle}`}
            >
              Shop Now
            </a>
          ) : (
            <span className="text-xs text-gray-400 font-medium">Out of Stock</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function PlaceholderCard({ index }: { index: number }) {
  const placeholders = [
    { name: "Alpha Focus Stack", price: "$79.99", desc: "Premium nootropic blend for sustained mental clarity and focus" },
    { name: "Clean Energy Complex", price: "$54.99", desc: "Crash-free energy with adaptogens and B-vitamin complex" },
    { name: "Pre-Workout Pro", price: "$64.99", desc: "Performance-grade pre-workout with citrulline and beta-alanine" },
    { name: "Deep Sleep Formula", price: "$49.99", desc: "Magnesium, glycine, and ashwagandha for restorative sleep" },
    { name: "Muscle Recovery +", price: "$69.99", desc: "BCAA and collagen matrix for accelerated muscle repair" },
    { name: "Longevity NMN+", price: "$89.99", desc: "NAD+ precursor complex for cellular energy and vitality" },
  ];
  const p = placeholders[index % placeholders.length];
  return (
    <div className="product-card">
      <div className="aspect-square bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center">
        <div className="text-5xl">{["⚡", "🌿", "💪", "🌙", "🔬", "✦"][index % 6]}</div>
      </div>
      <div className="p-5">
        <h4 className="font-semibold text-gray-900 text-base mb-1">{p.name}</h4>
        <p className="text-gray-500 text-sm line-clamp-2 mb-4">{p.desc}</p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-gray-900">{p.price}</span>
          <a href="#email-capture" className="btn-primary text-xs py-2 px-4">Coming Soon</a>
        </div>
      </div>
    </div>
  );
}

export function CategorySections() {
  const { data: products, isLoading } = useShopifyProducts();
  const hasProducts = !isLoading && products && products.length > 0;

  return (
    <>
      {CATEGORIES.map((cat, catIndex) => (
        <section
          key={cat.id}
          id={cat.id}
          className={`py-24 bg-gradient-to-b ${cat.accent} scroll-mt-16`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Category header split-section */}
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20 ${cat.imageLeft ? "" : ""}`}>
              <motion.div
                initial={{ opacity: 0, x: cat.imageLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`relative ${cat.imageLeft ? "order-1 lg:order-2" : ""}`}
              >
                <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
                  <img
                    src={cat.image}
                    alt={cat.imageAlt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
                    <span className="text-sm font-semibold text-primary">{cat.label} Collection</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: cat.imageLeft ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className={cat.imageLeft ? "order-2 lg:order-1" : ""}
              >
                <p className="section-label mb-4">{cat.label}</p>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
                  {cat.tagline}
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed mb-8">
                  {cat.description}
                </p>

                <ul className="space-y-3 mb-10">
                  {cat.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700 text-sm font-medium">{b}</span>
                    </li>
                  ))}
                </ul>

                <a href={`#${cat.id}-products`} className="btn-primary inline-flex">
                  Shop {cat.label}
                </a>
              </motion.div>
            </div>

            {/* Product grid */}
            <div id={`${cat.id}-products`}>
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-gray-900">
                  {cat.label} Products
                </h3>
                <a href="#email-capture" className="text-sm font-medium text-primary hover:underline">
                  View all →
                </a>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="rounded-2xl bg-white/60 h-72 animate-pulse" />
                  ))}
                </div>
              ) : hasProducts ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {products!
                    .slice(catIndex * 4, catIndex * 4 + 4)
                    .concat(
                      products!.slice(
                        catIndex * 4,
                        catIndex * 4 + Math.max(0, 4 - products!.slice(catIndex * 4, catIndex * 4 + 4).length)
                      )
                    )
                    .slice(0, 4)
                    .map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[0, 1, 2, 3].map((i) => (
                    <PlaceholderCard key={i} index={catIndex * 4 + i} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
