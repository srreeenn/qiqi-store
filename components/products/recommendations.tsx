"use client";

import { Product } from "@/types/product";
import { products } from "@/data/products";
import Link from "next/link";
import { motion } from "framer-motion";
import ProductImage from "@/components/products/product-image";

function getRecommendations(currentProduct: Product): Product[] {
  const sameCategory = products.filter(
    (p) => p.category === currentProduct.category && p.id !== currentProduct.id
  );
  const others = products.filter(
    (p) => p.category !== currentProduct.category && p.id !== currentProduct.id
  );
  return [...sameCategory, ...others].slice(0, 3);
}

export default function Recommendations({ product }: { product: Product }) {
  const recommended = getRecommendations(product);
  if (recommended.length === 0) return null;

  return (
    <section className="mt-24 border-t border-neutral-100 pt-16">

      {/* Header — reveals on scroll */}
      <motion.div
        className="mb-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">
          You May Also Like
        </p>
        <h2 className="mt-3 text-3xl font-light">Complete the Look</h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {recommended.map((item, index) => (
          <Link key={item.id} href={`/products/${item.slug}`} className="group block">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}       // ← was animate
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="overflow-hidden rounded-2xl"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <ProductImage
                  src={item.image}
                  alt={item.name}
                  id={item.id}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-2xl" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white px-5 py-2 text-xs uppercase tracking-widest text-black opacity-0 shadow transition-all duration-300 group-hover:opacity-100 whitespace-nowrap">
                  View Product
                </div>
              </div>
              <div className="mt-4">
                <p className="text-xs uppercase tracking-widest text-neutral-400">
                  {item.category}
                </p>
                <h3 className="mt-1 text-base font-medium">{item.name}</h3>
                <p className="mt-1 text-sm font-semibold">
                  ₹{item.price.toLocaleString("en-IN")} {/* ← was ₹{item.price} */}
                </p>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}