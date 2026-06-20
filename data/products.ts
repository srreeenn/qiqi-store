import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    slug: "ivory-chikankari-kurta",
    name: "Ivory Chikankari Kurta",
    category: "Women",
    price: 4599,
    image: "/images/kurta.jpg",
    description:
      "Handcrafted chikankari embroidery with contemporary tailoring.",
    featured: true,
  },
  {
    id: "2",
    slug: "midnight-nehru-jacket",
    name: "Midnight Nehru Jacket",
    category: "Men",
    price: 5999,
    image: "/images/jacket.jpg",
    description:
      "A modern interpretation of a timeless Indian classic.",
    featured: true,
  },
  {
    id: "3",
    slug: "sage-coord-set",
    name: "Sage Coord Set",
    category: "Modern Desi",
    price: 5299,
    image: "/images/coord.jpg",
    description:
      "Contemporary Indian styling with premium cotton blend.",
    featured: true,
  },
];