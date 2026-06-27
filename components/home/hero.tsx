"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden h-[100svh]">

      <Image
        src="/images/hero-poster.jpg"
        alt="QiQi Store"
        fill
        priority
        className="object-cover object-center"
      />

      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-5 sm:px-16">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-white/70 uppercase tracking-widest mb-3 text-[11px] sm:text-sm">
          Modern Desi Luxury
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="font-light text-white leading-tight mb-5 text-4xl sm:text-6xl lg:text-7xl">
          Wear Tradition.<br /><span className="italic">Live Contemporary.</span>
        </motion.h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="flex gap-3 flex-col sm:flex-row">
          <Link href="/collections" className="bg-white text-black uppercase tracking-widest px-8 py-3 text-xs hover:bg-white/90 active:scale-95 transition-all w-full sm:w-auto text-center">Shop Now</Link>
          <Link href="/about" className="border border-white text-white uppercase tracking-widest px-8 py-3 text-xs hover:bg-white/10 active:scale-95 transition-all w-full sm:w-auto text-center">Our Story</Link>
        </motion.div>
      </div>

    </section>
  );
}