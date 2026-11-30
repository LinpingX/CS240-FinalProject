export function SkeletonCard() {
  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
        <div className="skeleton h-48 w-full rounded-b-none" />
        <div className="card-body gap-3">
            <div className="skeleton h-5 w-3/4" />
            <div className="skeleton h-4 w-1/2" />
            <div className="card-actions justify-end mt-2">
                <div className="skeleton h-9 w-24 rounded-btn" />
            </div>
        </div>
    </div>
  );
}
 