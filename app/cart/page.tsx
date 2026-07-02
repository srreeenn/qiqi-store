"use client";

import { useCart } from "@/context/cart-context";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const ease: import("framer-motion").Easing = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cartItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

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
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease }}
        >
          <ShoppingBag className="h-14 w-14 text-neutral-200" />
        </motion.div>
        <motion.div
          className="flex flex-col items-center gap-2"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease, delay: 0.1 }}
        >
          <h1 className="text-2xl font-light tracking-tight">Your cart is empty</h1>
          <p className="text-sm font-light text-neutral-400">
            Looks like you haven&apos;t added anything yet.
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
            Explore Collections
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <>
    
      <AnimatePresence>
        {confirmId && productToRemove && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setConfirmId(null)}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ duration: 0.28, ease }}
              className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-xs
                         -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl
                         bg-white/90 backdrop-blur-xl
                         shadow-[0_32px_64px_rgba(0,0,0,0.16)]"
            >
              <div className="px-8 pt-8 pb-6 text-center">
                <h2 className="text-base font-semibold text-black">Remove Item</h2>
                <p className="mt-2 text-sm font-light leading-relaxed text-neutral-400">
                  Remove{" "}
                  <span className="font-medium text-neutral-700">
                    {productToRemove.product.name}
                  </span>{" "}
                  from your cart?
                </p>
              </div>
              <div className="border-t border-neutral-100">
                <div className="flex divide-x divide-neutral-100">
                  <button
                    onClick={() => setConfirmId(null)}
                    className="flex-1 py-4 text-sm text-neutral-500 hover:bg-neutral-50 transition-colors"
                  >
                    Keep
                  </button>
                  <button
                    onClick={() => {
                      if (confirmId_productId && confirmId_size) {
                        removeItem(confirmId_productId, confirmId_size);
                      }
                      setConfirmId(null);
                    }}
                    className="flex-1 py-4 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-4xl px-6 py-12 sm:py-16">

   
      <motion.h1
        className="mb-10 flex items-baseline gap-2 text-3xl font-light tracking-tight"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease }}
      >
        Your Cart
        <span className="text-2xl font-light tracking-normal text-neutral-400">
          ({totalItems})
        </span>
      </motion.h1>

       
        <motion.div
          className="divide-y divide-neutral-100"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <AnimatePresence>
            {items.map(({ product, quantity, size }) => (
              <motion.div
                key={`${product.id}-${size}`}
                variants={cartItem}
                exit={{ opacity: 0, x: -40, transition: { duration: 0.3, ease } }}
                // ↓ no flex-wrap — controls group stays right-aligned on all sizes
                className="flex items-center gap-3 py-6 sm:gap-6"
              >
            
                <div className="relative h-20 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-neutral-100 sm:h-24 sm:w-20">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-grow">
                  <p className="text-xs uppercase tracking-widest text-neutral-400">
                    {product.category}
                  </p>
                  <h3 className="mt-0.5 truncate text-sm font-medium sm:text-base">
                    {product.name}
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-neutral-400 mt-0.5">
                    Size: {size}
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </div>

          
                <div className="ml-auto flex flex-shrink-0 items-center gap-2 sm:gap-4">

                 
                  <div className="flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-2">
                    <motion.button
                      onClick={() => decrement(product.id, size)}
                      whileTap={{ scale: 0.75 }}
                      transition={{ duration: 0.12 }}
                      className="flex h-5 w-5 items-center justify-center rounded-full
                                 text-neutral-400 hover:bg-neutral-100 hover:text-black transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3 w-3" />
                    </motion.button>

                    <div className="relative w-4 overflow-hidden text-center">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={quantity}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.15, ease }}
                          className="block text-sm font-medium"
                        >
                          {quantity}
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    <motion.button
                      onClick={() => increment(product.id, size)}
                      whileTap={{ scale: 0.75 }}
                      transition={{ duration: 0.12 }}
                      className="flex h-5 w-5 items-center justify-center rounded-full
                                 text-neutral-400 hover:bg-neutral-100 hover:text-black transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3 w-3" />
                    </motion.button>
                  </div>

               
                  <p className="hidden w-20 text-right text-sm font-semibold sm:block">
                    ₹{(product.price * quantity).toLocaleString("en-IN")}
                  </p>

                 
                  <motion.button
                    onClick={() => setConfirmId(`${product.id}-${size}`)}
                    whileTap={{ scale: 0.8 }}
                    className="text-neutral-300 hover:text-red-400 transition-colors"
                    aria-label={`Remove ${product.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

       
        <motion.div
          className="mt-10 rounded-2xl bg-neutral-50 p-6 sm:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 0.2 }}
        >
          <h2 className="mb-6 text-lg font-light tracking-tight">Order Summary</h2>
          <div className="space-y-3 text-sm text-neutral-600">
            <div className="flex justify-between">
              <span>Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})</span>
              <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>
            <div className="my-4 border-t border-neutral-200" />
            <div className="flex justify-between text-base font-semibold text-black">
              <span>Total</span>
              <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <Link
            href="/checkout"
            className="mt-8 block w-full rounded-full bg-black py-4 text-center
                       text-xs text-white uppercase tracking-widest
                       transition-all duration-300 hover:bg-neutral-800"
          >
            Proceed to Checkout
          </Link>
          <Link
            href="/collections"
            className="mt-4 block text-center text-xs text-neutral-400
                       hover:text-black transition-colors tracking-wide"
          >
            ← Continue Shopping
          </Link>
        </motion.div>

      </div>
    </>
  );
}