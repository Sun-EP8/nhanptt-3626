import { Skeleton } from "@heroui/react";

export function SkeletonDetail() {
  return (
    <div className="min-h-screen bg-black">
      <div className="w-full h-[50vh] bg-zinc-900 animate-pulse" />
      <div className="container mx-auto px-4 -mt-32 relative z-10 flex flex-col md:flex-row gap-8">
        <Skeleton className="w-64 h-96 rounded-xl bg-zinc-800" />
        <div className="flex-1 space-y-4 pt-12">
          <Skeleton className="w-3/4 h-12 rounded-lg bg-zinc-800" />
          <Skeleton className="w-1/2 h-6 rounded-lg bg-zinc-800" />
          <div className="flex gap-2">
            <Skeleton className="w-20 h-8 rounded-full bg-zinc-800" />
            <Skeleton className="w-20 h-8 rounded-full bg-zinc-800" />
          </div>
          <Skeleton className="w-full h-32 rounded-lg bg-zinc-800 mt-4" />
        </div>
      </div>
    </div>
  );
}
