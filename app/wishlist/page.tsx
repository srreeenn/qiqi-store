"use client";

import { useWishlist } from "@/context/wishlist-context";
import { useCart } from "@/context/cart-context";
import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import ProductImage from "@/components/products/product-image";

const ease: import("framer-motion").Easing = [0.22, 1, 0.36, 1];
const SIZES = ["XS", "S", "M", "L", "XL"];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

export default function WishlistPage() {
  const { items, toggleItem } = useWishlist();
  const { addItem } = useCart();
  const [sizePicker, setSizePicker] = useState<string | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const handleAddToCart = (productId: string) => {
    const product = items.find((i) => i.id === productId);
    const size = selectedSizes[productId];
    if (!product || !size) return;
    addItem(product, size);
    setSizePicker(null);
  };

  // Empty state
  if (items.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease }}
        >
          <Heart className="h-14 w-14 text-neutral-200" />
        </motion.div>
        <motion.div
          className="flex flex-col items-center gap-2"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease, delay: 0.1 }}
        >
          <h1 className="text-2xl font-light tracking-tight">Your wishlist is empty</h1>
          <p className="text-sm font-light text-neutral-400">
            Save items you love and come back to them later.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease, delay: 0.2 }}
        >
          <Link
            href="/collections"
            className="rounded-full bg-black px-8 py-3 text-xs text-white uppercase tracking-widest transition-all duration-300 hover:bg-neutral-800"
          >
            Explore Collection
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      {/* iOS-style Size Picker Modal */}
      <AnimatePresence>
        {sizePicker && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSizePicker(null)}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ duration: 0.28, ease }}
              className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-sm
                         -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl
                         bg-white/90 backdrop-blur-xl
                         shadow-[0_32px_64px_rgba(0,0,0,0.16)]"
            >
              <div className="px-8 pt-8 pb-2 text-center">
                <h2 className="text-base font-semibold text-black">Select Size</h2>
                <p className="mt-1 text-sm font-light text-neutral-400">
                  {items.find((i) => i.id === sizePicker)?.name}
                </p>
              </div>

              <div className="px-8 py-6">
                <div className="flex flex-wrap justify-center gap-3">
                  {SIZES.map((size) => (
                    <motion.button
                      key={size}
                      whileTap={{ scale: 0.88 }}
                      onClick={() =>
                        setSelectedSizes((prev) => ({ ...prev, [sizePicker]: size }))
                      }
                      className={`rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
                        selectedSizes[sizePicker] === size
                          ? "border-black bg-black text-white"
                          : "border-neutral-200 hover:border-black"
                      }`}
                    >
                      {size}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="border-t border-neutral-100">
                <div className="flex divide-x divide-neutral-100">
                  <button
                    onClick={() => setSizePicker(null)}
                    className="flex-1 py-4 text-sm text-neutral-500 hover:bg-neutral-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleAddToCart(sizePicker)}
                    disabled={!selectedSizes[sizePicker]}
                    className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-colors ${
                      selectedSizes[sizePicker]
                        ? "text-black hover:bg-neutral-50"
                        : "text-neutral-300 cursor-not-allowed"
                    }`}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">

        {/* Header — refined scale, matches cart */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">Saved Items</p>
          <h1 className="mt-3 text-3xl font-light tracking-tight sm:text-4xl">
            My Wishlist
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </motion.div>

        {/* Grid — staggered */}
        <motion.div
          className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <AnimatePresence>
            {items.map((product) => (
              <motion.div
                key={product.id}
                variants={item}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.25, ease } }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease }}
                className="group overflow-hidden rounded-2xl"
              >
                {/* Image */}
                <div className="relative overflow-hidden rounded-2xl bg-neutral-100">
                  <ProductImage src={product.image} alt={product.name} id={product.id} />

                  {/* Remove — tactile pulse */}
                  <motion.button
                    onClick={() => toggleItem(product)}
                    whileTap={{ scale: 0.7 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-4 top-4 z-10 rounded-full bg-white/80 backdrop-blur-sm p-2 shadow"
                    aria-label={`Remove ${product.name} from wishlist`}
                  >
                    <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                  </motion.button>

                  {/* Add to Cart — slides up, matches ProductCard */}
                  <button
                    onClick={() => setSizePicker(product.id)}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2
                               rounded-full bg-black px-5 py-2 text-xs uppercase tracking-widest text-white
                               opacity-0 translate-y-2
                               transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
                               group-hover:opacity-100 group-hover:translate-y-0
                               whitespace-nowrap"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Add to Cart
                  </button>
                </div>

                {/* Info */}
                <div className="mt-4">
                  <p className="text-xs uppercase tracking-wide text-neutral-400">
                    {product.category}
                  </p>
                  <h3 className="mt-1 text-base font-medium tracking-tight">{product.name}</h3>
                  <p className="mt-1.5 font-semibold tracking-tight">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
}