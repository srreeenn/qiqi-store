"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, X, SearchX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";
import { Product } from "@/types/product";
import Link from "next/link";
import ProductImage from "@/components/products/product-image";

const ease: import("framer-motion").Easing = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const resultItem = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease } },
};

export default function SearchBar({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results: Product[] = query.trim().length < 2 ? [] : products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.description.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Escape key closes search — standard UX expectation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const goToFullResults = () => {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      onClose();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    goToFullResults();
  };

  return (
    <>
      {/* Backdrop — click outside to close, consistent with modal pattern */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/10 backdrop-blur-[2px]"
      />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.25, ease }}
        className="absolute top-full left-0 z-50 w-full border-b border-neutral-100 bg-white px-6 py-6 shadow-lg sm:px-8"
      >
        {/* Search Input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-4">
          <Search className="h-5 w-5 flex-shrink-0 text-neutral-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, categories..."
            className="flex-grow text-base outline-none placeholder:text-neutral-300 sm:text-lg"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-neutral-400 hover:text-black transition-colors"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </form>

        {/* Live Results */}
        <AnimatePresence mode="wait">
          {query.trim().length >= 2 && (
            <motion.div
              key={query.trim().length >= 2 ? "results" : "empty"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-6"
            >
              {results.length === 0 ? (
                <div className="flex flex-col items-center gap-3 py-10 text-center">
                  <SearchX className="h-8 w-8 text-neutral-200" />
                  <p className="text-sm text-neutral-400">
                    No results for{" "}
                    <span className="font-medium text-black">&quot;{query}&quot;</span>
                  </p>
                </div>
              ) : (
                <>
                  <p className="mb-4 text-xs uppercase tracking-widest text-neutral-400">
                    {results.length} {results.length === 1 ? "result" : "results"}
                  </p>

                  <motion.div
                    className="grid gap-1"
                    variants={container}
                    initial="hidden"
                    animate="show"
                  >
                    {results.slice(0, 5).map((product) => (
                      <motion.div key={product.id} variants={resultItem}>
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={onClose}
                          className="flex items-center gap-4 rounded-xl p-3 transition-colors duration-200 hover:bg-neutral-50 active:bg-neutral-100"
                        >
                          <div className="h-14 w-12 flex-shrink-0 overflow-hidden rounded-lg">
                            <ProductImage
                              src={product.image}
                              alt={product.name}
                              id={product.id}
                              className="!aspect-auto h-full w-full"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs uppercase tracking-widest text-neutral-400">
                              {product.category}
                            </p>
                            <p className="truncate font-medium">{product.name}</p>
                            <p className="text-sm text-neutral-500">
                              ₹{product.price.toLocaleString("en-IN")}
                            </p>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>

                  {results.length > 5 && (
                    <button
                      onClick={goToFullResults}
                      className="mt-4 text-sm text-neutral-500 underline underline-offset-2 hover:text-black transition-colors"
                    >
                      View all {results.length} results
                    </button>
                  )}
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}