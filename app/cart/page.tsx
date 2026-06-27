"use client";
import { useCart } from "@/context/cart-context";
import { Minus, Plus, Trash2, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

export default function CartPage() {
  const { items, increment, decrement, removeItem, totalItems, totalPrice } = useCart();
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const confirmId_productId = confirmId?.split("-")[0];
  const confirmId_size = confirmId?.split("-").slice(1).join("-");
  const productToRemove = items.find(
    (i) => i.product.id === confirmId_productId && i.size === confirmId_size
  );

  if (items.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center px-6">
        <ShoppingBag className="h-16 w-16 text-neutral-300" />
        <h1 className="text-3xl font-light">Your cart is empty</h1>
        <p className="text-neutral-500">Looks like you haven't added anything yet.</p>
        <Link
          href="/"
          className="rounded-full bg-black px-8 py-3 text-white transition hover:scale-105"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Remove Confirmation Modal */}
      <AnimatePresence>
        {confirmId && productToRemove && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmId(null)}
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-8 shadow-2xl"
            >
              {/* Close button */}
              <button
                onClick={() => setConfirmId(null)}
                className="absolute right-4 top-4 text-neutral-300 hover:text-black transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <h2 className="text-xl font-light">Remove Item</h2>
              <p className="mt-3 text-sm text-neutral-500">
                Are you sure you want to remove{" "}
                <span className="font-medium text-black">
                  {productToRemove.product.name}
                </span>{" "}
                from your cart?
              </p>

              <div className="mt-8 flex gap-3">
                <button
                  onClick={() => setConfirmId(null)}
                  className="flex-1 rounded-full border border-neutral-200 py-3 text-sm transition hover:border-black"
                >
                  Keep Item
                </button>
                <button
                  onClick={() => {
                    if (confirmId_productId && confirmId_size) {
                      removeItem(confirmId_productId, confirmId_size);
                    }
                    setConfirmId(null);
                  }}
                  className="flex-1 rounded-full bg-red-500 py-3 text-sm text-white transition hover:bg-red-600"
                >
                  Yes, Remove
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="mb-10 text-4xl font-light">Your Cart ({totalItems})</h1>

        <div className="divide-y divide-neutral-100">
          <AnimatePresence>
            {items.map(({ product, quantity, size }) => (
              <motion.div
                key={`${product.id}-${size}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-wrap items-center gap-4 py-6 sm:flex-nowrap sm:gap-6"
              >
              <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>

                <div className="flex-grow">
                  <p className="text-xs uppercase tracking-widest text-neutral-400">
                    {product.category}
                  </p>
                  <h3 className="mt-1 text-lg font-medium">{product.name}</h3>
                  <p className="text-xs uppercase tracking-widest text-neutral-400 mt-0.5">
                    Size: {size}
                  </p>
                  <p className="mt-1 text-sm font-semibold">₹{product.price}</p>
                </div>

                <div className="flex items-center gap-3 rounded-full border border-neutral-200 px-4 py-2">
                  <button
                    onClick={() => decrement(product.id, size)}
                    className="text-neutral-500 hover:text-black transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-4 text-center text-sm font-medium">{quantity}</span>
                  <button
                    onClick={() => increment(product.id, size)}
                    className="text-neutral-500 hover:text-black transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <p className="hidden w-24 text-right font-semibold sm:block">
                  ₹{product.price * quantity}
                </p>

                <button
                  onClick={() => setConfirmId(`${product.id}-${size}`)}
                  className="text-neutral-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="mt-10 rounded-2xl bg-neutral-50 p-8">
          <h2 className="mb-6 text-xl font-light">Order Summary</h2>
          <div className="space-y-3 text-sm text-neutral-600">
            <div className="flex justify-between">
              <span>Subtotal ({totalItems} items)</span>
              <span>₹{totalPrice}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>
            <div className="my-4 border-t border-neutral-200" />
            <div className="flex justify-between text-lg font-semibold text-black">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>
          </div>
          <Link
              href="/checkout"
              className="mt-8 block w-full rounded-full bg-black py-4 text-center text-white transition hover:scale-[1.02]"
          >
            Proceed to Checkout
          </Link>
          <Link
            href="/"
            className="mt-4 block text-center text-sm text-neutral-500 hover:text-black transition-colors"
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </>
  );
}