import { ProductGridSkeleton } from "@/components/store/product-grid-skeleton";

export default function SearchLoading() {
  return (
    <main className="storefront-container py-12">
      <div className="mb-10">
        <div className="h-10 w-80 skeleton animate-pulse" />
        <div className="mt-4 h-4 w-full max-w-xl skeleton animate-pulse" />
      </div>
      <div className="mb-8 h-14 w-full skeleton animate-pulse" />
      <ProductGridSkeleton />
    </main>
  );
}
