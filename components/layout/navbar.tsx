"use client";

import React, { useState, useEffect, useCallback} from "react";
import Link from "next/link";
import { ShoppingBag, Heart, Search, Menu, X } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { AnimatePresence, motion } from "framer-motion";
import SearchBar from "./search-bar";
import { Easing } from "framer-motion";
import { usePathname }from "next/navigation";

const ease: Easing = [0.22, 1, 0.36, 1];

const NAV_LINKS = [
  { label: "Collections", href: "/collections" },
  { label: "Women", href: "/collections?category=Women" },
  { label: "Men", href: "/collections?category=Men" },
  { label: "Modern Desi", href: "/collections?category=Modern%20Desi" },
];

const Navbar = () => {
  const { totalItems } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  
  const pathname = usePathname();
  const handleCloseSearchBar = useCallback(() => setSearchOpen(false), []);
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);


  // Scroll-aware background
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-30 w-full transition-all duration-500 ${
        scrolled
          ? "bg-white border-b border-gray-100 shadow-[0_1px_12px_rgba(0,0,0,0.06)]"
          : "bg-white/80 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-8 py-6">

        {/* Logo */}
        <div className="text-2xl font-serif font-bold tracking-widest text-gray-900">
          <Link href="/">QiQi</Link>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-gray-600">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative hover:text-black transition-colors duration-200 group"
            >
              {link.label}
              {/* Underline slide-in on hover */}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-black transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-6">

          {/* Search */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="text-gray-900 hover:text-black transition-colors"
            aria-label="Toggle search"
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            className="relative text-gray-900 hover:text-black transition-colors"
            aria-label={`Wishlist, ${wishlistCount} items`}
          >
            <Heart className="h-5 w-5" />
            <AnimatePresence>
              {wishlistCount > 0 && (
                <motion.span
                  key={wishlistCount}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.4, 1], opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: ease as Easing}}
                  className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative text-gray-900 hover:text-black transition-colors"
            aria-label={`Cart, ${totalItems} items`}
          >
            <ShoppingBag className="h-5 w-5" />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.4, 1], opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: ease as Easing }}
                  className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] text-white"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Mobile Menu Toggle — animated icon swap */}
          <button
            className="md:hidden text-gray-900"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.2, ease: ease as Easing }}
                >
                  <X className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0, rotate: 45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -45 }}
                  transition={{ duration: 0.2, ease: ease as Easing }}
                >
                  <Menu className="h-5 w-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

        </div>
      </div>

      {/* Search Bar */}
      <AnimatePresence>
        {searchOpen && <SearchBar onClose={() => setSearchOpen(false)} />}
      </AnimatePresence>

      {/* Mobile Menu — slides down */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: ease as Easing }}
            className="overflow-hidden md:hidden border-b border-gray-100 bg-white"
          >
            <motion.div
              className="flex flex-col gap-6 px-8 py-6"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06 } },
              }}
            >
              {NAV_LINKS.map((link) => (
                <motion.div
                  key={link.href}
                  variants={{
                    hidden: { opacity: 0, x: -12 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: ease as Easing } },
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-sm uppercase tracking-widest text-gray-600 hover:text-black transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
};

export default Navbar;