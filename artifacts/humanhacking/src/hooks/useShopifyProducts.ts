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
  availableForSale: boolean;
}

const SHOPIFY_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
const STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN;
const ENDPOINT = `https://${SHOPIFY_DOMAIN}/api/2024-01/graphql.json`;

const query = `
  query GetProducts {
    products(first: 20) {
      edges {
        node {
          id
          title
          description
          handle
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          images(first: 1) {
            edges {
              node {
                url
                altText
              }
            }
          }
          variants(first: 1) {
            edges {
              node {
                id
                availableForSale
              }
            }
          }
        }
      }
    }
  }
`;

async function fetchShopifyProducts(): Promise<ShopifyProduct[]> {
  if (!SHOPIFY_DOMAIN || !STOREFRONT_TOKEN) {
    throw new Error("Missing Shopify environment variables");
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "X-Shopify-Storefront-Access-Token": STOREFRONT_TOKEN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch products from Shopify");
  }

  const json = await response.json();

  if (json.errors) {
    throw new Error(json.errors[0].message);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const products = json.data.products.edges.map(({ node }: any) => {
    const variantNode = node.variants.edges[0]?.node;
    const variantIdRaw = variantNode?.id;
    let variantId = null;
    if (variantIdRaw) {
      const parts = variantIdRaw.split("/");
      variantId = parts[parts.length - 1];
    }

    return {
      id: node.id,
      title: node.title,
      description: node.description,
      handle: node.handle,
      price: node.priceRange.minVariantPrice.amount,
      currency: node.priceRange.minVariantPrice.currencyCode,
      imageUrl: node.images.edges[0]?.node.url || "",
      imageAlt: node.images.edges[0]?.node.altText || node.title,
      variantId,
      availableForSale: variantNode?.availableForSale ?? false,
    };
  });

  return products;
}

export function useShopifyProducts() {
  return useQuery({
    queryKey: ["shopify-products"],
    queryFn: fetchShopifyProducts,
  });
}
