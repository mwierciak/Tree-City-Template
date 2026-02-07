"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    setIsOpen,
    removeItem,
    updateQuantity,
    clearCart,
    totalPrice,
  } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="animate-fade-in fixed inset-0 z-50 bg-charcoal-900/40"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div className="animate-slide-in-right fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-wood-200 px-6 py-4">
          <h2 className="font-heading text-xl text-charcoal-900">Your Cart</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-charcoal-600 transition-colors hover:text-charcoal-900"
            aria-label="Close cart"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="15" y1="5" x2="5" y2="15" />
              <line x1="5" y1="5" x2="15" y2="15" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className="mb-4 text-wood-300"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <p className="mb-2 font-heading text-lg text-charcoal-700">
                Your cart is empty
              </p>
              <p className="mb-6 text-sm text-charcoal-400">
                Discover our handcrafted laser-cut pieces
              </p>
              <Link
                href="/shop"
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-wood-700 px-6 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-wood-600"
              >
                Browse Shop
              </Link>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li
                  key={item.product.id}
                  className="flex gap-4 rounded-lg border border-wood-100 bg-wood-50 p-3"
                >
                  {/* Product image placeholder */}
                  <div
                    className="h-16 w-16 flex-shrink-0 rounded-md"
                    style={{
                      background: item.product.placeholderGradient,
                    }}
                  />

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between">
                      <h3 className="font-heading text-sm text-charcoal-900">
                        {item.product.name}
                      </h3>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="ml-2 text-charcoal-400 transition-colors hover:text-copper-600"
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        >
                          <line x1="11" y1="3" x2="3" y2="11" />
                          <line x1="3" y1="3" x2="11" y2="11" />
                        </svg>
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity - 1
                            )
                          }
                          className="flex h-6 w-6 items-center justify-center rounded border border-wood-200 text-xs text-charcoal-700 transition-colors hover:bg-wood-100"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm text-charcoal-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity + 1
                            )
                          }
                          className="flex h-6 w-6 items-center justify-center rounded border border-wood-200 text-xs text-charcoal-700 transition-colors hover:bg-wood-100"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-charcoal-900">
                        ${((item.product.price * item.quantity) / 100).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-wood-200 px-6 py-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-charcoal-600">Subtotal</span>
              <span className="font-heading text-lg text-charcoal-900">
                ${(totalPrice / 100).toFixed(2)}
              </span>
            </div>
            <button className="mb-2 w-full rounded-lg bg-copper-600 py-3 text-sm font-semibold text-cream transition-colors hover:bg-copper-500">
              Checkout — Coming Soon
            </button>
            <button
              onClick={clearCart}
              className="w-full py-2 text-xs text-charcoal-400 transition-colors hover:text-charcoal-700"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
