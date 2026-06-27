"use client";
import { useWishlist } from "@/context/wishlist-context";
import { useCart } from "@/context/cart-context";
import { Heart, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import ProductImage from "@/components/products/product-image";

const SIZES = ["XS", "S", "M", "L", "XL"];

export default function WishlistPage() {
  const { items, toggleItem } = useWishlist();
  const { addItem } = useCart();
  const [sizePicker, setSizePicker] = useState<string | null>(null); // product.id
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({}); // productId → size

  const handleAddToCart = (productId: string) => {
    const product = items.find((i) => i.id === productId);
    const size = selectedSizes[productId];
    if (!product || !size) return;
    addItem(product, size);
    setSizePicker(null);
  };

  if (items.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center px-6">
        <Heart className="h-16 w-16 text-neutral-300" />
        <h1 className="text-3xl font-light">Your wishlist is empty</h1>
        <p className="text-neutral-500">Save items you love and come back to them later.</p>
        <Link
          href="/collections"
          className="rounded-full bg-black px-8 py-3 text-white transition hover:scale-105"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Size Picker Modal */}
      <AnimatePresence>
        {sizePicker && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSizePicker(null)}
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-8 shadow-2xl"
            >
              <button
                onClick={() => setSizePicker(null)}
                className="absolute right-4 top-4 text-neutral-300 hover:text-black transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <h2 className="text-xl font-light">Select Size</h2>
              <p className="mt-1 text-sm text-neutral-400">
                {items.find((i) => i.id === sizePicker)?.name}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() =>
                      setSelectedSizes((prev) => ({ ...prev, [sizePicker]: size }))
                    }
                    className={`rounded-full border px-4 py-2 text-sm transition ${
                      selectedSizes[sizePicker] === size
                        ? "border-black bg-black text-white"
                        : "border-neutral-200 hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handleAddToCart(sizePicker)}
                disabled={!selectedSizes[sizePicker]}
                className={`mt-8 w-full flex items-center justify-center gap-3 rounded-full py-4 text-white transition ${
                  selectedSizes[sizePicker]
                    ? "bg-black hover:scale-[1.02]"
                    : "cursor-not-allowed bg-neutral-300"
                }`}
              >
                <ShoppingBag className="h-4 w-4" />
                {selectedSizes[sizePicker] ? "Add to Cart" : "Select a Size"}
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">Saved Items</p>
          <h1 className="mt-3 text-5xl font-light">My Wishlist</h1>
          <p className="mt-3 text-neutral-500">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {items.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="group overflow-hidden rounded-2xl"
              >
                {/* Image */}
                <div className="relative overflow-hidden rounded-2xl bg-neutral-100">
                <ProductImage
                  src={product.image}
                  alt={product.name}
                  id={product.id}
                />

                  {/* Remove from wishlist */}
                  <button
                    onClick={() => toggleItem(product)}
                    className="absolute right-4 top-4 rounded-full bg-white p-2 shadow transition hover:scale-110"
                  >
                    <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                  </button>

                  {/* Add to Cart on hover — opens size picker */}
                  <button
                    onClick={() => setSizePicker(product.id)}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-black px-5 py-2 text-sm text-white opacity-0 transition-all duration-200 group-hover:opacity-100 whitespace-nowrap"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Cart
                  </button>
                </div>

                {/* Info */}
                <div className="mt-4">
                  <p className="text-sm text-neutral-500">{product.category}</p>
                  <h3 className="mt-1 text-lg font-medium">{product.name}</h3>
                  <p className="mt-2 font-semibold">₹{product.price}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}