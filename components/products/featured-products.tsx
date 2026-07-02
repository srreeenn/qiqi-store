"use client";

import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "./product-card";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as [number, number,number,number]
    },
  },
};

export default function FeaturedProducts() {
  const featured = products.filter((p) => p.featured);

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">

        {/* Header — slides up as section enters viewport */}
        <motion.div
          className="mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
            Featured Collection
          </p>
          <h2 className="mt-3 text-3xl font-light sm:text-4xl">
            Curated For You
          </h2>
        </motion.div>

        {/* Grid — staggered card reveals on scroll */}
        <motion.div
          className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {featured.map((product) => (
            <motion.div key={product.id} variants={item}>
              <Link href={`/products/${product.slug}`} className="block">
                <ProductCard product={product} />
              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}