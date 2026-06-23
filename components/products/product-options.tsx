"use client";
import { useState } from "react";
import { Product } from "@/types/product";
import AddToCartButton from "./add-to-cart-button";

const SIZES = ["XS", "S", "M", "L", "XL"];

export default function ProductOptions({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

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
              onClick={() => setSelectedSize(size)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                selectedSize === size
                  ? "border-black bg-black text-white"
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