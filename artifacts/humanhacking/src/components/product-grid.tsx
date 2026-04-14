import { motion } from "framer-motion";
import { useShopifyProducts } from "../hooks/useShopifyProducts";
import { Button } from "@/components/ui/button";

export function ProductGrid() {
  const { data: products, isLoading, isError } = useShopifyProducts();
  const SHOPIFY_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;

  if (isLoading) {
    return (
      <div className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center text-white tracking-tight">Available Augmentations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-96 rounded-xl bg-white/5 border border-white/10 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (isError || !products || products.length === 0) {
    return (
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10" id="products">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-white tracking-tighter uppercase font-mono">
            <span className="text-primary mr-2">/</span>
            Available Augmentations
          </h2>
        </motion.div>
        <div className="glass-panel rounded-xl p-10 text-center border border-primary/30">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
            <span className="text-primary text-2xl font-mono">!</span>
          </div>
          <p className="text-white font-mono uppercase tracking-wider mb-2">Storefront API Connection Required</p>
          <p className="text-muted-foreground text-sm max-w-lg mx-auto leading-relaxed">
            To display live products, your Shopify store needs a <strong className="text-primary">Storefront API access token</strong>.
            In Shopify Admin, go to Settings &rarr; Apps &rarr; Develop Apps &rarr; your app &rarr; API credentials, then enable the Storefront API and copy the <em>public access token</em> (starts with a different format than your current token). Update the <code className="text-primary">VITE_SHOPIFY_STOREFRONT_TOKEN</code> secret.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10" id="products">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-white tracking-tighter uppercase font-mono">
          <span className="text-primary mr-2">/</span>
          Available Augmentations
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative flex flex-col glass-panel rounded-xl overflow-hidden hover:glow-blue transition-all duration-500 hover:border-primary/50"
          >
            <div className="aspect-square relative overflow-hidden bg-black/40">
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.imageAlt}
                  className="object-cover w-full h-full opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  No Image Data
                </div>
              )}
            </div>

            <div className="p-6 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white tracking-tight leading-tight uppercase font-mono">
                  {product.title}
                </h3>
                <span className="text-primary font-mono bg-primary/10 px-2 py-1 rounded text-sm whitespace-nowrap">
                  {product.currency} {product.price}
                </span>
              </div>
              
              <div className="mb-6 flex-1">
                <p className="text-sm text-muted-foreground font-mono text-xs uppercase opacity-70 mb-2 border-b border-white/10 pb-2">
                  Scientific Spec
                </p>
                <p className="text-gray-300 text-sm line-clamp-3">
                  {product.description || "Proprietary biohacking compound designed for maximum optimization."}
                </p>
              </div>

              {product.variantId && product.availableForSale ? (
                <Button
                  className="w-full bg-primary/10 hover:bg-primary text-primary hover:text-black border border-primary/50 hover:border-primary uppercase font-bold tracking-widest transition-all duration-300 group-hover:glow-blue-intense font-mono rounded-none"
                  onClick={() => {
                    window.location.href = `https://${SHOPIFY_DOMAIN}/cart/${product.variantId}:1`;
                  }}
                  data-testid={`button-buy-${product.handle}`}
                >
                  [ Initialize Protocol ]
                </Button>
              ) : (
                <Button disabled className="w-full bg-white/5 text-muted-foreground border border-white/10 uppercase font-mono rounded-none">
                  [ Out of Stock ]
                </Button>
              )}
            </div>
            
            {/* Sci-fi decorative elements */}
            <div className="absolute top-2 left-2 w-2 h-2 bg-primary/50 rounded-full group-hover:bg-primary transition-colors" />
            <div className="absolute bottom-2 right-2 w-8 h-[1px] bg-primary/50" />
            <div className="absolute bottom-2 right-2 w-[1px] h-8 bg-primary/50" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
