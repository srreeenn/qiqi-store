import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "./product-card";

export default function FeaturedProducts() {
  const featured = products.filter((p) => p.featured);

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 sm:mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
            Featured Collection
          </p>
          <h2 className="mt-3 text-3xl font-light sm:text-4xl">
            Curated For You
          </h2>
        </div>
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="block transition-transform duration-200 hover:scale-[1.02]"
            >
              <ProductCard product={product} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}