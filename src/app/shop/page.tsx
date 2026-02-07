import type { Metadata } from "next";
import ShopContent from "@/components/ShopContent";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse handcrafted laser-cut signs, wall art, decor, and gifts. Custom cutting services for wood, acrylic, leather, and more.",
};

export default function ShopPage() {
  return <ShopContent />;
}
