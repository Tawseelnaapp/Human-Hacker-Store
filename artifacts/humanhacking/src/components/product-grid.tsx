import { motion } from "framer-motion";
import { useShopifyProducts } from "../hooks/useShopifyProducts";
import { Button } from "@/components/ui/button";

export function ProductGrid() {
  const { data: products, isLoading } = useShopifyProducts();

  return (
    <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10" id="products">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center text-white tracking-tighter uppercase font-mono">
          <span className="text-primary mr-2">/</span>
          Available Products
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
          Products are managed in Shopify Admin. Add a product there, publish it, and it can appear here.
        </p>
      </motion.div>

      {isLoading ? null : null}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products?.map((product, index) => (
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
                  Shopify Managed
                </p>
                <p className="text-gray-300 text-sm line-clamp-3">
                  {product.description || "Product content is managed in Shopify Admin and synced to the storefront."}
                </p>
              </div>

              {product.checkoutUrl ? (
                <Button
                  className="w-full bg-primary/10 hover:bg-primary text-primary hover:text-black border border-primary/50 hover:border-primary uppercase font-bold tracking-widest transition-all duration-300 group-hover:glow-blue-intense font-mono rounded-none"
                  onClick={() => {
                    window.location.href = product.checkoutUrl!;
                  }}
                  data-testid={`button-buy-${product.handle}`}
                >
                  View in Shopify
                </Button>
              ) : (
                <Button disabled className="w-full bg-white/5 text-muted-foreground border border-white/10 uppercase font-mono rounded-none">
                  [ Not Published ]
                </Button>
              )}
            </div>

            <div className="absolute top-2 left-2 w-2 h-2 bg-primary/50 rounded-full group-hover:bg-primary transition-colors" />
            <div className="absolute bottom-2 right-2 w-8 h-[1px] bg-primary/50" />
            <div className="absolute bottom-2 right-2 w-[1px] h-8 bg-primary/50" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
