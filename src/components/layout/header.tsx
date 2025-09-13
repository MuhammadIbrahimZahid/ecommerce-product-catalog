"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { ShoppingCart } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Header() {
  const { getCartItemsCount } = useCart();
  const pathname = usePathname();
  const itemCount = getCartItemsCount();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-xl font-bold">
            ShopCatalog
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className={`hover:text-gray-600 ${
                pathname === "/" ? "font-medium" : ""
              }`}
            >
              Products
            </Link>
            <Link href="/cart" className="relative hover:text-gray-600">
              <ShoppingCart className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
