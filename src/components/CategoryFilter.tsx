"use client";

interface CategoryFilterProps {
  categories: { value: string; label: string }[];
  active: string;
  onChange: (value: string) => void;
}

export default function CategoryFilter({
  categories,
  active,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat.value}
          onClick={() => onChange(cat.value)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-150 ${
            active === cat.value
              ? "bg-wood-700 text-cream"
              : "bg-wood-100 text-charcoal-800 hover:bg-wood-200"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
