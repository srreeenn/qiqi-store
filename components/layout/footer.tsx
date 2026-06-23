import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-100 bg-white px-8 py-16 mt-auto">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">

          {/* Brand */}
          <div className="md:col-span-2">
            <p className="text-2xl font-serif font-bold tracking-widest">QiQi</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-500">
              Premium Indian fashion crafted for the modern generation.
              Timeless silhouettes, contemporary elegance.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.3em] text-neutral-400">
              Modern Desi Luxury
            </p>
          </div>

          {/* Shop */}
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-neutral-400">
              Shop
            </p>
            <div className="flex flex-col gap-4 text-sm text-neutral-600">
              <Link href="/collections" className="hover:text-black transition-colors">All Collections</Link>
              <Link href="/collections?category=Women" className="hover:text-black transition-colors">Women</Link>
              <Link href="/collections?category=Men" className="hover:text-black transition-colors">Men</Link>
              <Link href="/collections?category=Modern Desi" className="hover:text-black transition-colors">Modern Desi</Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-neutral-400">
              Company
            </p>
            <div className="flex flex-col gap-4 text-sm text-neutral-600">
              <Link href="/about" className="hover:text-black transition-colors">Our Story</Link>
              <Link href="/contact" className="hover:text-black transition-colors">Contact Us</Link>
              <Link href="/wishlist" className="hover:text-black transition-colors">Wishlist</Link>
              <Link href="/cart" className="hover:text-black transition-colors">Cart</Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-neutral-100 pt-8 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} QiQi Store. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-black transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-black transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-black transition-colors cursor-pointer">Shipping Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}