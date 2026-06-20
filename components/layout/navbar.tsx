import React from 'react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="w-full py-6 px-8 flex items-center justify-between bg-white border-b border-gray-100">
      {/* Logo Area */}
      <div className="text-2xl font-serif font-bold tracking-widest text-gray-900">
        <Link href="/">QiQi</Link>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-gray-600">
        <Link href="/collections" className="hover:text-black transition-colors">Collections</Link>
        <Link href="/about" className="hover:text-black transition-colors">Our Story</Link>
        <Link href="/contact" className="hover:text-black transition-colors">Contact</Link>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <button className="text-sm uppercase tracking-widest text-gray-900">Cart (0)</button>
      </div>
    </nav>
  );
};

export default Navbar;