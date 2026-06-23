import Link from 'next/link';

import Hero from "@/components/home/hero";
import FeaturedProducts from "@/components/products/featured-products";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
    </>
  );
}