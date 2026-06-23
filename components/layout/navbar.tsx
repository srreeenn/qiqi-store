"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Heart, Search, Menu, X } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { AnimatePresence } from "framer-motion";
import SearchBar from "./search-bar";

const Navbar = () => {
  const { totalItems } = useCart();
  const { totalItems: wishlistCount } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-30 w-full border-b border-gray-100 bg-white">
      <div className="flex items-center justify-between px-8 py-6">
        {/* Logo */}
        <div className="text-2xl font-serif font-bold tracking-widest text-gray-900">
          <Link href="/">QiQi</Link>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-gray-600">
          <Link href="/collections" className="hover:text-black transition-colors">Collections</Link>
          <Link href="/collections?category=Women" className="hover:text-black transition-colors">Women</Link>
          <Link href="/collections?category=Men" className="hover:text-black transition-colors">Men</Link>
          <Link href="/collections?category=Modern Desi" className="hover:text-black transition-colors">Modern Desi</Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-6">
          {/* Search */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="text-gray-900 hover:text-black transition-colors"
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Wishlist */}
          <Link href="/wishlist" className="relative text-gray-900 hover:text-black transition-colors">
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link href="/cart" className="relative text-gray-900 hover:text-black transition-colors">
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] text-white">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-gray-900"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Search Bar Dropdown */}
      <AnimatePresence>
        {searchOpen && (
          <SearchBar onClose={() => setSearchOpen(false)} />
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-gray-100 flex flex-col gap-6 px-8 py-6 md:hidden z-40">
          <Link href="/collections" onClick={() => setMenuOpen(false)} className="text-sm uppercase tracking-widest text-gray-600 hover:text-black transition-colors">Collections</Link>
          <Link href="/collections?category=Women" onClick={() => setMenuOpen(false)} className="text-sm uppercase tracking-widest text-gray-600 hover:text-black transition-colors">Women</Link>
          <Link href="/collections?category=Men" onClick={() => setMenuOpen(false)} className="text-sm uppercase tracking-widest text-gray-600 hover:text-black transition-colors">Men</Link>
          <Link href="/collections?category=Modern Desi" onClick={() => setMenuOpen(false)} className="text-sm uppercase tracking-widest text-gray-600 hover:text-black transition-colors">Modern Desi</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;