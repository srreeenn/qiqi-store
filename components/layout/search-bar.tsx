"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { products } from "@/data/products";
import { Product } from "@/types/product";
import Link from "next/link";
import ProductImage from "@/components/products/product-image";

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      onClose();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="absolute top-full left-0 w-full bg-white border-b border-neutral-100 shadow-lg z-50 px-8 py-6"
    >
      {/* Search Input */}
      <form onSubmit={handleSubmit} className="flex items-center gap-4">
        <Search className="h-5 w-5 text-neutral-400 flex-shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products, categories..."
          className="flex-grow text-lg outline-none placeholder:text-neutral-300"
        />
        <button
          type="button"
          onClick={onClose}
          className="text-neutral-400 hover:text-black transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </form>

      {/* Live Results */}
      <AnimatePresence>
        {query.trim().length >= 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-6"
          >
            {results.length === 0 ? (
              <p className="text-sm text-neutral-400">
                No results for "<span className="text-black">{query}</span>"
              </p>
            ) : (
              <>
                <p className="mb-4 text-xs uppercase tracking-widest text-neutral-400">
                  {results.length} {results.length === 1 ? "result" : "results"}
                </p>
                <div className="grid gap-3">
                  {results.slice(0, 5).map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-4 rounded-xl p-3 hover:bg-neutral-50 transition-colors"
                    >
                      <div className="h-14 w-12 flex-shrink-0 rounded-lg overflow-hidden">
                        <ProductImage
                          src={product.image}
                          alt={product.name}
                          id={product.id}
                          className="!aspect-auto h-full w-full"
                        />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest text-neutral-400">
                          {product.category}
                        </p>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-neutral-500">₹{product.price}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                {results.length > 5 && (
                  <button
                    onClick={handleSubmit as any}
                    className="mt-4 text-sm text-neutral-500 underline hover:text-black transition-colors"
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
  );
}