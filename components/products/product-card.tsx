"use client";

import { Product } from "@/types/product";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.2 }}
      className="group overflow-hidden rounded-2xl"
    >
      <div className="relative overflow-hidden rounded-2xl bg-neutral-100">
        <div className="aspect-[4/5] w-full" />

        <button className="absolute right-4 top-4 rounded-full bg-white p-2 shadow">
          <Heart className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4">
        <p className="text-sm text-neutral-500">
          {product.category}
        </p>

        <h3 className="mt-1 text-lg font-medium">
          {product.name}
        </h3>

        <p className="mt-2 font-semibold">
          ₹{product.price}
        </p>
      </div>
    </motion.div>
  );
}