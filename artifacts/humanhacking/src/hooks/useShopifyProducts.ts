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

interface ShopifyMoneyV2 {
  amount: string;
  currencyCode: string;
}

interface ShopifyImageNode {
  url: string;
  altText: string | null;
}

interface ShopifyVariantNode {
  id: string;
  availableForSale: boolean;
}

interface ShopifyProductNode {
  id: string;
  title: string;
  description: string;
  handle: string;
  priceRange: {
    minVariantPrice: ShopifyMoneyV2;
  };
  images: {
    edges: { node: ShopifyImageNode }[];
  };
  variants: {
    edges: { node: ShopifyVariantNode }[];
  };
}

interface CollectionResponse {
  data: {
    collectionByHandle: {
      products: {
        edges: { node: ShopifyProductNode }[];
      };
    } | null;
  };
  errors?: { message: string }[];
}

interface AllProductsResponse {
  data: {
    products: {
      edges: { node: ShopifyProductNode }[];
    };
  };
  errors?: { message: string }[];
}

const SHOPIFY_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN as string;
const STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN as string;
const ENDPOINT = `https://${SHOPIFY_DOMAIN}/api/2024-01/graphql.json`;

const COLLECTION_QUERY = `
  query GetBiohackingCollection {
    collectionByHandle(handle: "biohacking") {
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
  }
`;

const ALL_PRODUCTS_QUERY = `
  query GetAllProducts {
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

function extractNumericId(gid: string): string {
  const parts = gid.split("/");
  return parts[parts.length - 1];
}

function mapProductNode(node: ShopifyProductNode): ShopifyProduct {
  const variantNode = node.variants.edges[0]?.node ?? null;
  const variantGid = variantNode?.id ?? null;
  const variantNumericId = variantGid ? extractNumericId(variantGid) : null;
  // Shopify cart permalink: adding variant to cart and proceeding to checkout
  const checkoutUrl = variantNumericId
    ? `https://${SHOPIFY_DOMAIN}/cart/${variantNumericId}:1`
    : null;

  return {
    id: node.id,
    title: node.title,
    description: node.description,
    handle: node.handle,
    price: node.priceRange.minVariantPrice.amount,
    currency: node.priceRange.minVariantPrice.currencyCode,
    imageUrl: node.images.edges[0]?.node.url ?? "",
    imageAlt: node.images.edges[0]?.node.altText ?? node.title,
    variantId: variantNumericId,
    checkoutUrl,
    availableForSale: variantNode?.availableForSale ?? false,
  };
}

async function fetchShopifyProducts(): Promise<ShopifyProduct[]> {
  if (!SHOPIFY_DOMAIN || !STOREFRONT_TOKEN) {
    throw new Error("Missing Shopify environment variables");
  }

  const headers = {
    "X-Shopify-Storefront-Access-Token": STOREFRONT_TOKEN,
    "Content-Type": "application/json",
  };

  // First try the Biohacking collection
  const collectionRes = await fetch(ENDPOINT, {
    method: "POST",
    headers,
    body: JSON.stringify({ query: COLLECTION_QUERY }),
  });

  if (!collectionRes.ok) {
    throw new Error(`Shopify API error: ${collectionRes.status}`);
  }

  const collectionJson = (await collectionRes.json()) as CollectionResponse;

  if (!collectionJson.errors && collectionJson.data.collectionByHandle) {
    const nodes = collectionJson.data.collectionByHandle.products.edges.map(
      (e) => e.node
    );
    if (nodes.length > 0) {
      return nodes.map(mapProductNode);
    }
  }

  // Fall back to all products if collection not found or empty
  const allRes = await fetch(ENDPOINT, {
    method: "POST",
    headers,
    body: JSON.stringify({ query: ALL_PRODUCTS_QUERY }),
  });

  if (!allRes.ok) {
    throw new Error(`Shopify API error: ${allRes.status}`);
  }

  const allJson = (await allRes.json()) as AllProductsResponse;

  if (allJson.errors?.length) {
    throw new Error(allJson.errors[0].message);
  }

  return allJson.data.products.edges.map((e) => mapProductNode(e.node));
}

export function useShopifyProducts() {
  return useQuery({
    queryKey: ["shopify-products"],
    queryFn: fetchShopifyProducts,
  });
}
