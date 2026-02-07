"use client";

import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";
import AnimateOnScroll from "./AnimateOnScroll";

export default function FeaturedProducts() {
  const featured = products.filter((p) => p.featured);

  return (
    <section className="bg-parchment py-24">
      <div className="mx-auto max-w-6xl px-6">
        <AnimateOnScroll>
          <div className="mb-12 text-center">
            <h2 className="mb-3 font-heading text-3xl text-charcoal-900 sm:text-4xl">
              Featured Pieces
            </h2>
            <p className="mx-auto max-w-lg text-charcoal-600">
              A selection of our most popular laser-cut creations, each crafted
              with precision and care.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, i) => (
            <AnimateOnScroll key={product.id} delay={i * 100}>
              <ProductCard product={product} />
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll>
          <div className="mt-12 text-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 font-medium text-copper-600 transition-colors hover:text-copper-500"
            >
              View All Products
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
