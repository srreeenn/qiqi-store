"use client";

import { Product } from "@/types/product";
import AddToCartButton from "./add-to-cart-button";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";

const SIZES = ["XS", "S", "M", "L", "XL"] as const;
type Size = typeof SIZES[number];


export default function ProductOptions({ product }: { product: Product }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const rawSize = searchParams.get("size");
  const selectedSize: Size | null = SIZES.includes(rawSize as Size)
    ? (rawSize as Size)
    : null;

  const setSize = useCallback(
    (size: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("size", size);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  return (
    <>
      {/* Size Selector */}
      <div className="mt-8">
        <p className="mb-3 text-sm uppercase tracking-widest text-neutral-500">
          Select Size
        </p>
        <div className="flex gap-3">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => setSize(size)}
              className={`rounded-full border px-4 py-2 text-sm transition-all duration-200 ${
                selectedSize === size
                  ? "border-black bg-black text-white scale-105"
                  : "border-neutral-200 hover:border-black"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
        {!selectedSize && (
          <p className="mt-2 text-xs text-neutral-400">Please select a size</p>
        )}
      </div>

      {/* Add to Cart */}
      <div className="mt-8">
        <AddToCartButton
          product={product}
          disabled={!selectedSize}
          size={selectedSize ?? ""}
        />
      </div>
    </>
  );
}