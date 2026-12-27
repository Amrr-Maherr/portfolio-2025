import view1 from "../../../assets/images/projects/ai-search-assistant/view-1.jpg";
import view2 from "../../../assets/images/projects/ai-search-assistant/view-2.jpg";
import view3 from "../../../assets/images/projects/ai-search-assistant/view-3.jpg";
import view4 from "../../../assets/images/projects/ai-search-assistant/view-4.jpg";
import view5 from "../../../assets/images/projects/ai-search-assistant/view-5.jpg";
import view6 from "../../../assets/images/projects/ai-search-assistant/view-6.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "AI Search Assistant - Zid Storefront Widgets",
  theme: "light",
  tags: ["next", "react", "javascript", "tailwind", "radix", "zid", "ecommerce", "api", "dashboard"],
  videoBorder: false,
  description:
    "A multi-tenant AI shopping assistant for Zid stores: a Laravel backend that indexes each store's catalog and answers shopper questions, plus embeddable widgets a merchant adds to any theme with one script tag - a product Q&A box, a product-card recommendation badge and a floating assistant with chat search, product comparison and similar-product suggestions. Includes the merchant dashboard where the assistant is configured.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: view1,
        natural: true,
        alt: "Product page with the assistant feature box injected above the product details",
        caption: "Product page - the feature box is injected above the product details from a merchant-set selector",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: view2,
        natural: true,
        alt: "Floating assistant launcher opened on a storefront page",
        caption: "Floating assistant - the four capabilities offered to the shopper",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: view3,
        natural: true,
        alt: "Chat search answering a shopper question with product cards",
        caption: "Chat search - a natural-language question answered with matched products and prices",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: view4,
        natural: true,
        alt: "Product comparison sheet with two products side by side and an AI recommendation",
        caption: "Product comparison - two products side by side with an AI recommendation",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: view5,
        natural: true,
        alt: "Similar products sheet showing alternatives with prices and tags",
        caption: "Similar products - vector-based alternatives with price, stock and tags",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: view6,
        natural: true,
        alt: "Product Q&A sheet answering a question grounded in the product description",
        caption: "Product Q&A - answers grounded in the product description",
      },
    },
    {
      type: "list",
      props: {
        title: "Key Features",
        items: [
          "Four widget entry points from one loader script: product Q&A box, product-card badge, floating assistant and search field",
          "Widget settings (title, colours, placement selector, badge text) come from the merchant dashboard through a bootstrap API, not from the theme",
          "JWT widget token issued per store and session, so the embed works on any Zid theme without exposing keys",
          "Catalog indexing and vector search behind four intents: search, find similar, compare products and product Q&A",
          "Merchant dashboard for assistant controls, products, analytics and subscription, plus an admin side for plans, features and tenants",
          "Multi-tenant Laravel API with queue workers, per-tenant usage quotas and response caching",
        ],
      },
    },
    {
      type: "text",
      props: {
        title: "Technical Highlights",
        text: "Laravel 12 API with a React 19 SPA dashboard (React Router, TanStack Query and Table, Recharts, shadcn/Radix, Tailwind 4). The widgets are built as React custom elements with Vite and served by the API host, with a Next.js proxy service for cross-origin storefronts. Client work for NEOXERO, so there is no public demo or repository link.",
      },
    },
    {
      type: "text",
      props: {
        title: "Note on the Screenshots",
        text: "Screenshots were captured from the widget build running locally against the project's demo dataset; the client deployment is internal and the AI provider behind it was switched off when the company closed.",
      },
    },
  ],
} as const satisfies ProjectContent;
