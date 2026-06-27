import { products } from "@/data/products";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import ProductOptions from "@/components/products/product-options";
import Recommendations from "@/components/products/recommendations";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} | Qiqi Store`,
    description: product.description,
  };
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-16">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">

        {/* Image */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-neutral-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">
            {product.category}
          </p>
          <h1 className="mt-3 text-3xl font-light leading-tight sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-xl font-semibold sm:text-2xl">₹{product.price}</p>

          <div className="my-6 h-px bg-neutral-100" />

          <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
            {product.description}
          </p>

          <ProductOptions product={product} />

          <div className="my-6 h-px bg-neutral-100 sm:my-8" />

          <div className="space-y-3 text-sm text-neutral-500">
            <p>✦ Free shipping on orders above ₹2,999</p>
            <p>✦ Easy 15-day returns</p>
            <p>✦ Handcrafted with care in India</p>
          </div>
        </div>
      </div>

      <Recommendations product={product} />
    </div>
  );
}