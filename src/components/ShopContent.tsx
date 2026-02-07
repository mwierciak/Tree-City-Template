"use client";

import { useState } from "react";
import { products } from "@/data/products";
import { services } from "@/data/services";
import ProductCard from "./ProductCard";
import ServiceCard from "./ServiceCard";
import CategoryFilter from "./CategoryFilter";
import AnimateOnScroll from "./AnimateOnScroll";
import type { ProductCategory, MaterialType } from "@/types";

const productCategories = [
  { value: "all", label: "All" },
  { value: "signs", label: "Signs" },
  { value: "wall-art", label: "Wall Art" },
  { value: "home-decor", label: "Home Decor" },
  { value: "gifts", label: "Gifts" },
  { value: "custom", label: "Custom" },
];

const materialCategories = [
  { value: "all", label: "All Materials" },
  { value: "wood", label: "Wood" },
  { value: "acrylic", label: "Acrylic" },
  { value: "leather", label: "Leather" },
  { value: "paper", label: "Paper" },
  { value: "fabric", label: "Fabric" },
  { value: "metal", label: "Metal" },
];

export default function ShopContent() {
  const [activeTab, setActiveTab] = useState<"products" | "services">(
    "products"
  );
  const [productCategory, setProductCategory] = useState("all");
  const [materialFilter, setMaterialFilter] = useState("all");

  const filteredProducts =
    productCategory === "all"
      ? products
      : products.filter(
          (p) => p.category === (productCategory as ProductCategory)
        );

  const filteredServices =
    materialFilter === "all"
      ? services
      : services.filter(
          (s) => s.materialType === (materialFilter as MaterialType)
        );

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-10">
          <h1 className="mb-3 font-heading text-4xl text-charcoal-900 sm:text-5xl">
            Our Shop
          </h1>
          <p className="max-w-lg text-charcoal-600">
            Browse our collection of handcrafted laser-cut products or explore
            our cutting services for your custom project.
          </p>
        </div>

        {/* Tab toggle */}
        <div className="mb-8 flex gap-1 rounded-lg bg-wood-100 p-1 sm:w-fit">
          <button
            onClick={() => setActiveTab("products")}
            className={`flex-1 rounded-md px-6 py-2 text-sm font-medium transition-all duration-150 sm:flex-none ${
              activeTab === "products"
                ? "bg-white text-charcoal-900 shadow-sm"
                : "text-charcoal-600 hover:text-charcoal-900"
            }`}
          >
            Products
          </button>
          <button
            onClick={() => setActiveTab("services")}
            className={`flex-1 rounded-md px-6 py-2 text-sm font-medium transition-all duration-150 sm:flex-none ${
              activeTab === "services"
                ? "bg-white text-charcoal-900 shadow-sm"
                : "text-charcoal-600 hover:text-charcoal-900"
            }`}
          >
            Services
          </button>
        </div>

        {/* Products view */}
        {activeTab === "products" && (
          <>
            <div className="mb-8">
              <CategoryFilter
                categories={productCategories}
                active={productCategory}
                onChange={setProductCategory}
              />
            </div>

            {filteredProducts.length === 0 ? (
              <p className="py-12 text-center text-charcoal-400">
                No products found in this category.
              </p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product, i) => (
                  <AnimateOnScroll key={product.id} delay={i * 80}>
                    <ProductCard product={product} />
                  </AnimateOnScroll>
                ))}
              </div>
            )}
          </>
        )}

        {/* Services view */}
        {activeTab === "services" && (
          <>
            <div className="mb-8">
              <CategoryFilter
                categories={materialCategories}
                active={materialFilter}
                onChange={setMaterialFilter}
              />
            </div>

            {filteredServices.length === 0 ? (
              <p className="py-12 text-center text-charcoal-400">
                No services found for this material.
              </p>
            ) : (
              <div className="flex flex-col gap-6">
                {filteredServices.map((service, i) => (
                  <AnimateOnScroll key={service.id} delay={i * 100}>
                    <ServiceCard service={service} />
                  </AnimateOnScroll>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
