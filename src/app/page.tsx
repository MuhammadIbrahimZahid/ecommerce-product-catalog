import ProductCatalog from "@/components/product/product-catalog";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Product Catalog</h1>
      <ProductCatalog />
    </div>
  );
}
