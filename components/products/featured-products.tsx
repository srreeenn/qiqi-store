import { products } from "@/data/products";
import ProductCard from "./product-card";

export default function FeaturedProducts() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
            Featured Collection
          </p>

          <h2 className="mt-3 text-4xl font-light">
            Curated For You
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  );
}