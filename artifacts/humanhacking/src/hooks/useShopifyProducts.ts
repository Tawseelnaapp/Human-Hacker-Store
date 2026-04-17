import { useQuery } from "@tanstack/react-query";

export interface ShopifyProduct {
  id: string;
  title: string;
  description: string;
  handle: string;
  price: string;
  currency: string;
  imageUrl: string;
  imageAlt: string;
  variantId: string | null;
  checkoutUrl: string | null;
  availableForSale: boolean;
}

const SHOPIFY_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN as string;

const PRODUCTS: ShopifyProduct[] = [
  {
    id: "morning-stack",
    title: "Morning Stack",
    description: "Daily performance support for energy, focus, and resilience.",
    handle: "morning-stack",
    price: "68.00",
    currency: "USD",
    imageUrl: "/images/category-performance.png",
    imageAlt: "Performance supplement stack",
    variantId: null,
    checkoutUrl: SHOPIFY_DOMAIN ? `https://${SHOPIFY_DOMAIN}/products/morning-stack` : null,
    availableForSale: true,
  },
  {
    id: "recovery-stack",
    title: "Recovery Stack",
    description: "Sleep, restore, and rebuild with a nightly recovery blend.",
    handle: "recovery-stack",
    price: "72.00",
    currency: "USD",
    imageUrl: "/images/category-recovery.png",
    imageAlt: "Recovery supplement stack",
    variantId: null,
    checkoutUrl: SHOPIFY_DOMAIN ? `https://${SHOPIFY_DOMAIN}/products/recovery-stack` : null,
    availableForSale: true,
  },
  {
    id: "longevity-stack",
    title: "Longevity Stack",
    description: "Daily support for healthy aging, vitality, and cellular health.",
    handle: "longevity-stack",
    price: "84.00",
    currency: "USD",
    imageUrl: "/images/category-longevity.png",
    imageAlt: "Longevity supplement stack",
    variantId: null,
    checkoutUrl: SHOPIFY_DOMAIN ? `https://${SHOPIFY_DOMAIN}/products/longevity-stack` : null,
    availableForSale: true,
  },
];

export function useShopifyProducts() {
  return useQuery({
    queryKey: ["shopify-products-native"],
    queryFn: async () => PRODUCTS,
    initialData: PRODUCTS,
    staleTime: Infinity,
  });
}
