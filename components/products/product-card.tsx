"use client";
import { Product } from "@/types/product";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useWishlist } from "@/context/wishlist-context";
import Image from "next/image"; // 1. Import Image

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toggleItem, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.2 }}
      className="group overflow-hidden rounded-2xl"
    >
      <div className="relative overflow-hidden rounded-2xl bg-neutral-100">
        
        {/* 2. Replace the placeholder div with Next/Image */}
        <div className="aspect-[4/5] w-full relative">
          <Image
            src={product.image} // Ensure your Product type has this field
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleItem(product);
          }}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/80 backdrop-blur-sm p-2 shadow transition hover:scale-110"
        >
           <Heart
            className={`h-4 w-4 transition-colors ${
              wishlisted ? "fill-red-500 text-red-500" : "text-neutral-600"
            }`}
          />
        </button>
        
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/90 backdrop-blur-sm px-5 py-2 text-sm text-white opacity-0 transition-all duration-200 group-hover:opacity-100 whitespace-nowrap">
          Select Size
        </div>
      </div>

      <div className="mt-4">
        <p className="text-sm text-neutral-500">{product.category}</p>
        <h3 className="mt-1 text-lg font-medium">{product.name}</h3>
        <p className="mt-2 font-semibold">₹{product.price}</p>
      </div>
    </motion.div>
  );
}