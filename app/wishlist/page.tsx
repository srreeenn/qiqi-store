"use client";
import { useWishlist } from "@/context/wishlist-context";
import { useCart } from "@/context/cart-context";
import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const PLACEHOLDER_COLORS = [
  "#E8DDD0",
  "#C9D4C5",
  "#D4C5C0",
  "#C5C9D4",
  "#D4CFC5",
  "#C5D4CE",
];

export default function WishlistPage() {
  const { items, toggleItem } = useWishlist();
  const { addItem } = useCart();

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
    <div className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-12">
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">Saved Items</p>
        <h1 className="mt-3 text-5xl font-light">My Wishlist</h1>
        <p className="mt-3 text-neutral-500">{items.length} {items.length === 1 ? "item" : "items"}</p>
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
              <div className="relative overflow-hidden rounded-2xl">
                <div
                  className="aspect-[4/5] w-full"
                  style={{
                    backgroundColor:
                      PLACEHOLDER_COLORS[parseInt(product.id) % PLACEHOLDER_COLORS.length],
                  }}
                />

                {/* Remove from wishlist */}
                <button
                  onClick={() => toggleItem(product)}
                  className="absolute right-4 top-4 rounded-full bg-white p-2 shadow transition hover:scale-110"
                >
                  <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                </button>

                {/* Add to Cart on hover */}
                <button
                  onClick={() => addItem(product)}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-black px-5 py-2 text-sm text-white opacity-0 transition-all duration-200 group-hover:opacity-100"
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
  );
}