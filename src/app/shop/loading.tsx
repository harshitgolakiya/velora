import { ProductGridSkeleton } from "@/components/store/product-grid-skeleton";

export default function ShopLoading() {
  return (
    <section className="storefront-container py-12">
      <div className="mb-6 h-4 w-40 skeleton animate-pulse" />
      <div className="mb-10 max-w-3xl">
        <div className="h-3 w-16 skeleton animate-pulse" />
        <div className="mt-4 h-12 w-64 skeleton animate-pulse" />
        <div className="mt-4 h-4 w-full max-w-xl skeleton animate-pulse" />
      </div>
      <div className="mb-8 h-12 w-full skeleton animate-pulse" />
      <ProductGridSkeleton />
    </section>
  );
}
