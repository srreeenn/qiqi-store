"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm uppercase tracking-[0.3em] text-neutral-500"
        >
          Modern Desi Luxury
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 text-6xl font-light tracking-tight md:text-8xl"
        >
          Wear Tradition.
          <br />
          Live Contemporary.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mx-auto mb-10 max-w-2xl text-lg text-neutral-600"
        >
          Premium Indian fashion crafted for the modern generation.
          Timeless silhouettes, contemporary elegance.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-4"
        >
          <Link
            href="/collections?category=Women"
            className="rounded-full bg-black px-8 py-3 text-white transition hover:scale-105"
          >
            Shop Women
          </Link>
          <Link
            href="/collections"
            className="rounded-full border px-8 py-3 transition hover:bg-neutral-100"
          >
            Explore Collection
          </Link>
        </motion.div>
      </div>
    </section>
  );
}