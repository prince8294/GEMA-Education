interface SkeletonProps {
  className?: string;
}

/** Reusable loading skeleton block with shimmer animation. */
export function Skeleton({ className = '' }: SkeletonProps) {
  return <div className={`skeleton ${className}`} aria-hidden="true" />;
}

/** Card-shaped skeleton for detail/outcome grids. */
export function CardSkeleton() {
  return (
    <div className="glass-card p-6 space-y-4" aria-hidden="true">
      <Skeleton className="h-12 w-12 rounded-xl" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
  );
}

/** Hero section skeleton shown during initial load. */
export function HeroSkeleton() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 pt-32 text-center" aria-hidden="true">
      <Skeleton className="mx-auto h-8 w-48 rounded-full" />
      <Skeleton className="mx-auto h-14 w-full max-w-2xl" />
      <Skeleton className="mx-auto h-6 w-full max-w-xl" />
      <Skeleton className="mx-auto h-6 w-full max-w-lg" />
      <Skeleton className="mx-auto h-12 w-40 rounded-full" />
    </div>
  );
}
