// store/products.ts
import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    name: "Luxury Silk Saree",
    description: "A beautiful hand-woven silk saree.",
    price: 5000,
    category: "Saree",
    image: "/saree.jpg",
    slug: "luxury-silk-saree",
    featured: true,
  },
];