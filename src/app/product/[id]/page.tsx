import { getProducts } from "@/lib/api";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Star } from "lucide-react";
import AddToCartButton from "@/components/product/add-to-cart-button";
import Link from "next/link";

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const products = await getProducts();
  const product = products.find((p) => p.id === Number.parseInt(params.id));

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/" className="text-blue-500 hover:underline">
          ← Back to products
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="bg-white rounded-lg border p-6 flex items-center justify-center">
          <div className="relative h-[300px] md:h-[400px] w-full">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain"
              priority
            />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">{product.title}</h1>
            <p className="text-gray-500 mt-2 capitalize">{product.category}</p>
          </div>

          <div className="flex items-center gap-1">
            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{product.rating.rate}</span>
            <span className="text-gray-500">
              ({product.rating.count} reviews)
            </span>
          </div>

          <div className="text-3xl font-bold">${product.price.toFixed(2)}</div>

          <div>
            <h3 className="font-medium mb-2">Description</h3>
            <p className="text-gray-600">{product.description}</p>
          </div>

          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
