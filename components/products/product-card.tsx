"use client";

import { Product } from "@/types/product";
import { Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useWishlist } from "@/context/wishlist-context";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toggleItem, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} // ← slowed + luxury easing
      className="group overflow-hidden rounded-2xl"
    >
      <div className="relative overflow-hidden rounded-2xl bg-neutral-100">
        <div className="aspect-[4/5] w-full relative">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        {/* Wishlist — whileTap gives tactile click feedback */}
        <motion.button
          onClick={(e) => {
            e.preventDefault();
            toggleItem(product);
          }}
          whileTap={{ scale: 0.7 }}
          transition={{ duration: 0.15 }}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/80 backdrop-blur-sm p-2 shadow"
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <motion.div
            animate={wishlisted ? { scale: [1, 1.5, 1] } : { scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <Heart
              className={`h-4 w-4 transition-colors duration-200 ${
                wishlisted ? "fill-red-500 text-red-500" : "text-neutral-600"
              }`}
            />
          </motion.div>
        </motion.button>

        {/* "Select Size" — slides up AND fades in, slides down AND fades out */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/90 backdrop-blur-sm px-5 py-2 text-sm text-white
          opacity-0 translate-y-2
          transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
          group-hover:opacity-100 group-hover:translate-y-0
          whitespace-nowrap">
          Select Size
        </div>
      </div>

      {/* Info block — slides up gently on card hover for a layered feel */}
      <div className="mt-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
        <p className="text-sm text-neutral-500 tracking-wide uppercase text-xs">{product.category}</p>
        <h3 className="mt-1 text-base font-medium tracking-tight">{product.name}</h3>
        <p className="mt-1.5 font-semibold tracking-tight">₹{product.price.toLocaleString("en-IN")}</p>
      </div>
    </motion.div>
  );
}