"use client";
import { useState } from "react";
import Image from "next/image";

const PLACEHOLDER_COLORS = [
  "#E8DDD0",
  "#C9D4C5",
  "#D4C5C0",
  "#C5C9D4",
  "#D4CFC5",
  "#C5D4CE",
];

interface ProductImageProps {
  src: string;
  alt: string;
  id: string;
  className?: string;
}

export default function ProductImage({ src, alt, id, className = "" }: ProductImageProps) {
  const [error, setError] = useState(false);

  const placeholderColor =
    PLACEHOLDER_COLORS[parseInt(id) % PLACEHOLDER_COLORS.length];

  if (error || !src) {
    return (
      <div
        className={`aspect-[4/5] w-full ${className}`}
        style={{ backgroundColor: placeholderColor }}
      />
    );
  }

  return (
    <div className={`relative aspect-[4/5] w-full ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        onError={() => setError(true)}
      />
    </div>
  );
}