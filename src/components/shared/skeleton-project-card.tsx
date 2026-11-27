import * as React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonProjectCard() {
  return (
    <div className="flex flex-col gap-2.5 p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-36 rounded-md" />
        <Skeleton className="h-3.5 w-10 rounded-md" />
      </div>
      <Skeleton className="h-3.5 w-full rounded-md" />
      <Skeleton className="h-3.5 w-4/5 rounded-md" />
      <div className="flex items-center justify-between pt-2">
        <div className="flex gap-1.5">
          <Skeleton className="h-4.5 w-14 rounded-md" />
          <Skeleton className="h-4.5 w-16 rounded-md" />
        </div>
        <div className="flex gap-1">
          <Skeleton className="size-6 rounded-md" />
          <Skeleton className="size-6 rounded-md" />
        </div>
      </div>
    </div>
  );
}
