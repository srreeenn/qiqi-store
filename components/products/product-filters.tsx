"use client";
import { useState } from "react";

const CATEGORIES = ["All", "Women", "Men", "Modern Desi"];

interface ProductFiltersProps {
  selected: string;
  onSelect: (category: string) => void;
}

export default function ProductFilters({ selected, onSelect }: ProductFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`rounded-full border px-5 py-2 text-sm uppercase tracking-widest transition ${
            selected === cat
              ? "border-black bg-black text-white"
              : "border-neutral-200 text-neutral-600 hover:border-black"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}