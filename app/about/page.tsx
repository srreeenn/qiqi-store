import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Our Story | QiQi Store",
  description: "Learn about QiQi Store — premium Indian fashion for the modern generation.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-24">

      {/* Header */}
      <div className="mb-16 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-400">
          Who We Are
        </p>
        <h1 className="mt-4 text-4xl font-light sm:text-6xl">Our Story</h1>
      </div>

      {/* Story */}
      <div className="space-y-16">

        {/* Section 1 */}
        <div className="grid gap-8 md:grid-cols-2 md:gap-16 items-center">
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            <Image src="/images/about-1.jpg" alt="Rooted in Tradition" fill className="object-cover" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-400 mb-4">
              The Beginning
            </p>
            <h2 className="text-2xl font-light mb-6 sm:text-3xl">Rooted in Tradition</h2>
            <p className="text-neutral-600 leading-relaxed">
              QiQi was born from a simple belief — that Indian fashion deserves
              to be celebrated on the world stage. We started with a small
              collection of hand-embroidered kurtas and a vision to bring
              the richness of Indian craftsmanship to the modern wardrobe.
            </p>
          </div>
        </div>

        {/* Section 2 */}
        <div className="grid gap-8 md:grid-cols-2 md:gap-16 items-center">
          <div className="order-2 md:order-1">
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-400 mb-4">
              Our Philosophy
            </p>
            <h2 className="text-2xl font-light mb-6 sm:text-3xl">Contemporary Elegance</h2>
            <p className="text-neutral-600 leading-relaxed">
              We believe tradition and modernity are not opposites — they are
              conversation partners. Every piece in our collection is designed
              to honour the artisan's craft while fitting seamlessly into the
              contemporary lifestyle of the modern Indian.
            </p>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl order-1 md:order-2">
            <Image src="/images/about-2.jpg" alt="Contemporary Elegance" fill className="object-cover" />
          </div>
        </div>

        {/* Section 3 */}
        <div className="grid gap-8 md:grid-cols-2 md:gap-16 items-center">
          <div className="relative aspect-square overflow-hidden rounded-2xl">
            <Image src="/images/about-3.webp" alt="Made With Care" fill className="object-cover" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-400 mb-4">
              Our Craft
            </p>
            <h2 className="text-2xl font-light mb-6 sm:text-3xl">Made With Care</h2>
            <p className="text-neutral-600 leading-relaxed">
              Each garment is sourced from skilled artisans across India —
              from the chikankari weavers of Lucknow to the block printers
              of Jaipur. We work directly with craftspeople to ensure fair
              wages, sustainable practices, and uncompromising quality.
            </p>
          </div>
        </div>

      </div>

      {/* Stats */}
      <div className="mt-24 grid grid-cols-3 gap-8 border-y border-neutral-100 py-12 text-center">
        <div>
          <p className="text-4xl font-light">50+</p>
          <p className="mt-2 text-xs uppercase tracking-widest text-neutral-400">Artisan Partners</p>
        </div>
        <div>
          <p className="text-4xl font-light">12</p>
          <p className="mt-2 text-xs uppercase tracking-widest text-neutral-400">States Sourced</p>
        </div>
        <div>
          <p className="text-4xl font-light">100%</p>
          <p className="mt-2 text-xs uppercase tracking-widest text-neutral-400">Handcrafted</p>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-24 text-center">
        <p className="text-2xl font-light text-neutral-600">
          Ready to wear the story?
        </p>
        <Link
          href="/collections"
          className="mt-8 inline-block rounded-full bg-black px-10 py-4 text-white transition hover:scale-105"
        >
          Explore the Collection
        </Link>
      </div>

    </div>
  );
}