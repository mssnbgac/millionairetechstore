import { Skeleton } from "./ui/skeleton";
import { Card, CardContent, CardFooter } from "./ui/card";

export function ProductCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <Skeleton className="aspect-square w-full" />
        <div className="p-4 space-y-2">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-3 w-3 rounded-full" />
            ))}
            <Skeleton className="h-3 w-12 ml-1" />
          </div>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/3" />
          <Skeleton className="h-5 w-1/4" />
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Skeleton className="h-9 w-full" />
      </CardFooter>
    </Card>
  );
}

interface ProductGridSkeletonProps {
  count?: number;
  columns?: "3" | "4";
}

export function ProductGridSkeleton({ count = 8, columns = "4" }: ProductGridSkeletonProps) {
  const gridClass =
    columns === "3"
      ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
      : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6";

  return (
    <div className={gridClass}>
      {[...Array(count)].map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
