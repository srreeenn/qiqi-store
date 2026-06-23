"use client";
import { useCart } from "@/context/cart-context";
import { Product } from "@/types/product";
import { ShoppingBag } from "lucide-react";

export default function AddToCartButton({
  product,
  disabled = false,
  size = "",
}: {
  product: Product;
  disabled?: boolean;
  size?: string;
}) {
  const { addItem } = useCart();

  return (
    <button
      onClick={() => addItem(product, size)}
      disabled={disabled}
      className={`flex items-center gap-3 rounded-full px-10 py-4 text-white transition ${
        disabled
          ? "cursor-not-allowed bg-neutral-300"
          : "bg-black hover:scale-105"
      }`}
    >
      <ShoppingBag className="h-5 w-5" />
      {disabled ? "Select a Size" : "Add to Cart"}
    </button>
  );
}