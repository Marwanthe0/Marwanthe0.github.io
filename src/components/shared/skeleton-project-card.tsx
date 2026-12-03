import * as React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonProjectCard() {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-lg border border-border bg-card p-5">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-24 rounded-md" />
          <Skeleton className="h-3.5 w-12 rounded-md" />
        </div>
        <Skeleton className="h-5 w-44 rounded-md" />
        <Skeleton className="h-3.5 w-full rounded-md" />
        <Skeleton className="h-3.5 w-4/5 rounded-md" />
      </div>
      <div className="flex flex-col gap-3 pt-2">
        <div className="flex gap-1.5">
          <Skeleton className="h-5 w-14 rounded-md" />
          <Skeleton className="h-5 w-16 rounded-md" />
          <Skeleton className="h-5 w-12 rounded-md" />
        </div>
        <div className="flex items-center justify-between border-t border-border/70 pt-3">
          <Skeleton className="h-4 w-20 rounded-md" />
          <div className="flex gap-1.5">
            <Skeleton className="size-7 rounded-md" />
            <Skeleton className="size-7 rounded-md" />
          </div>
        </div>
      </div>
    </div>
  );
}
