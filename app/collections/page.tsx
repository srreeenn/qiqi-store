"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import ProductCard from "@/components/products/product-card";
import ProductFilters from "@/components/products/product-filters";
import Link from "next/link";
import { motion, AnimatePresence, Easing } from "framer-motion";

const SORT_OPTIONS = [
  { label: "Default", value: "default" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Name: A to Z", value: "name-asc" },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08, // slightly tighter than featured — more products in grid
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
    },
  },
};

function CollectionsContent() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "All");
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = [...products];
    if (selectedCategory !== "All")
      result = result.filter((p) => p.category === selectedCategory);
    switch (sortBy) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "name-asc": result.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return result;
  }, [selectedCategory, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">

      {/* Header */}
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">
          Qiqi Store
        </p>
        <h1 className="mt-3 text-5xl font-light">Collections</h1>
        <p className="mt-3 text-neutral-500">
          {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
        </p>
      </motion.div>

      {/* Filters */}
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <ProductFilters selected={selectedCategory} onSelect={setSelectedCategory} />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full rounded-full border border-neutral-200 px-5 py-2 text-sm uppercase tracking-widest text-neutral-600 outline-none transition hover:border-black sm:w-auto"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[40vh] flex-col items-center justify-center gap-4 text-center"
          >
            <p className="text-2xl font-light text-neutral-300">No products found</p>
            <button
              onClick={() => setSelectedCategory("All")}
              className="text-sm underline text-neutral-500 hover:text-black transition-colors"
            >
              Clear filters
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={selectedCategory + sortBy}
            variants={container}
            initial="hidden"
            animate="show"        
            exit={{ opacity: 0 }}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((product) => (
              <motion.div key={product.id} variants={item}>
                <Link
                  href={`/products/${product.slug}`}
                  className="block"          
                >
                  <ProductCard product={product} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CollectionsPage() {
  return <Suspense><CollectionsContent /></Suspense>;
}