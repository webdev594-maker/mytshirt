const ProductSkeleton = () => (
  <div className="bg-card rounded-lg card-shadow overflow-hidden flex flex-col animate-pulse">
    <div className="bg-muted aspect-square" />
    <div className="p-4 space-y-3">
      <div className="h-3 bg-muted rounded w-16" />
      <div className="h-4 bg-muted rounded w-full" />
      <div className="h-4 bg-muted rounded w-3/4" />
      <div className="flex justify-between items-center mt-2">
        <div className="h-5 bg-muted rounded w-14" />
        <div className="h-8 w-8 bg-muted rounded" />
      </div>
    </div>
  </div>
);

export default ProductSkeleton;
