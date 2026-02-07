"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (product.price === 0) return;
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const isCustom = product.category === "custom";

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-wood-100 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-wood-200/50">
      {/* Image placeholder */}
      <div
        className="aspect-[4/3] w-full"
        style={{ background: product.placeholderGradient }}
      />

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-1 font-heading text-base text-charcoal-900">
          {product.name}
        </h3>
        <p className="mb-3 line-clamp-2 flex-1 text-sm leading-relaxed text-charcoal-600">
          {product.description}
        </p>

        {product.material && (
          <p className="mb-2 text-xs text-charcoal-400">{product.material}</p>
        )}

        <div className="flex items-center justify-between">
          {isCustom ? (
            <span className="text-sm font-medium text-copper-600">
              Request a Quote
            </span>
          ) : (
            <span className="font-heading text-lg text-charcoal-900">
              ${(product.price / 100).toFixed(2)}
            </span>
          )}

          <button
            onClick={handleAdd}
            disabled={isCustom}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-150 ${
              isCustom
                ? "border border-copper-600 text-copper-600 hover:bg-copper-600 hover:text-cream"
                : added
                  ? "bg-wood-600 text-cream"
                  : "bg-wood-700 text-cream hover:bg-wood-600 active:scale-95"
            }`}
          >
            {isCustom ? "Inquire" : added ? "Added!" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
