export function SkeletonCard() {
  return (
    <div className="bg-card rounded-lg p-4 space-y-3 animate-pulse">
      <div className="h-4 bg-muted rounded w-3/4"></div>
      <div className="h-3 bg-muted rounded w-1/2"></div>
      <div className="h-3 bg-muted rounded w-2/3"></div>
      <div className="h-8 bg-muted rounded mt-4"></div>
    </div>
  );
}

export default SkeletonCard;
