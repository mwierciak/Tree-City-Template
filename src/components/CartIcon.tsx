"use client";

import { useCart } from "@/context/CartContext";

export default function CartIcon() {
  const { totalItems, setIsOpen } = useCart();

  return (
    <button
      onClick={() => setIsOpen(true)}
      className="relative p-2 text-charcoal-800 transition-colors hover:text-copper-600"
      aria-label={`Shopping cart, ${totalItems} items`}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
      {totalItems > 0 && (
        <span
          key={totalItems}
          className="animate-badge-pulse absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-copper-600 text-[11px] font-semibold text-cream"
        >
          {totalItems}
        </span>
      )}
    </button>
  );
}
