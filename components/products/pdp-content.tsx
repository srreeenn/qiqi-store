"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Product } from "@/types/product";
import ProductOptions from "@/components/products/product-options";
import Recommendations from "@/components/products/recommendations";

// Shared easing — consistent with the rest of the app
const ease: import("framer-motion").Easing = [0.22, 1, 0.36, 1];

// Factory — keeps each element's variant DRY
function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease, delay },
  };
}

const PERKS = [
  "Free shipping on orders above ₹2,999",
  "Easy 15-day returns",
  "Handcrafted with care in India",
];

interface PDPContentProps {
  product: Product;
}

export default function PDPContent({ product }: PDPContentProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-16">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">

        {/* Image — cinematic scale reveal */}
        <motion.div
          className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-neutral-100"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease }}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Info column — choreographed top-to-bottom reveal */}
        <div className="flex flex-col justify-center">

          {/* Category */}
          <motion.p
            className="text-sm uppercase tracking-[0.3em] text-neutral-400"
            {...fadeUp(0.1)}
          >
            {product.category}
          </motion.p>

          {/* Name */}
          <motion.h1
            className="mt-3 text-3xl font-light leading-tight sm:text-4xl"
            {...fadeUp(0.18)}
          >
            {product.name}
          </motion.h1>

          {/* Price */}
          <motion.p
            className="mt-4 text-xl font-semibold sm:text-2xl"
            {...fadeUp(0.26)}
          >
            ₹{product.price.toLocaleString("en-IN")}
          </motion.p>

          {/* Divider — expands width */}
          <motion.div
            className="my-6 h-px bg-neutral-100 origin-left"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease, delay: 0.32 }}
          />

          {/* Description */}
          <motion.p
            className="text-sm leading-relaxed text-neutral-600 sm:text-base"
            {...fadeUp(0.38)}
          >
            {product.description}
          </motion.p>

          {/* ProductOptions — untouched internally, just revealed */}
          <motion.div {...fadeUp(0.44)}>
            <ProductOptions product={product} />
          </motion.div>

          {/* Divider */}
          <motion.div
            className="my-6 h-px bg-neutral-100 origin-left sm:my-8"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease, delay: 0.48 }}
          />

          {/* Perks — staggered */}
          <div className="space-y-3">
            {PERKS.map((perk, i) => (
              <motion.p
                key={perk}
                className="text-sm text-neutral-500"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease, delay: 0.52 + i * 0.08 }}
              >
                ✦ {perk}
              </motion.p>
            ))}
          </div>

        </div>
      </div>

      <Recommendations product={product} />
    </div>
  );
}