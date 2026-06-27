"use client";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/products/product-card";
import Link from "next/link";
import { Search } from "lucide-react";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return products.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">
          Search Results
        </p>
        <h1 className="mt-3 text-5xl font-light">
          "{query}"
        </h1>
        <p className="mt-3 text-neutral-500">
          {results.length} {results.length === 1 ? "result" : "results"} found
        </p>
      </div>

      {/* Results */}
      {results.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-6 text-center">
          <Search className="h-16 w-16 text-neutral-200" />
          <p className="text-2xl font-light text-neutral-400">
            No results for "{query}"
          </p>
          <p className="text-neutral-400 text-sm">
            Try searching for something else or browse our collections.
          </p>
          <Link
            href="/collections"
            className="rounded-full bg-black px-8 py-3 text-white transition hover:scale-105"
          >
            Browse Collections
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {results.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="block transition-transform duration-200 hover:scale-[1.02]"
            >
              <ProductCard product={product} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
import { Suspense } from "react";
export default function SearchPage() {
  return <Suspense><SearchContent /></Suspense>;
}
