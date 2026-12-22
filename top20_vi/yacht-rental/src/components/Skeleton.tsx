export function YachtCardSkeleton() {
  return (
    <div aria-hidden className="flex flex-col">
      <div className="skeleton aspect-[4/3]" />
      <div className="skeleton mt-5 h-7 w-1/2" />
      <div className="skeleton mt-3 h-4 w-2/3" />
      <div className="skeleton mt-5 h-4 w-1/3" />
    </div>
  )
}
