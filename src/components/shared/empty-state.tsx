import * as React from "react";
import { FolderSearch, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  icon?: LucideIcon;
  title?: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon: Icon = FolderSearch,
  title = "No results found",
  description,
  actionLabel,
  onAction,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/20 px-6 py-12 text-center ${className}`}
    >
      <div className="flex size-10 items-center justify-center rounded-md border border-border bg-background">
        <Icon className="size-5 text-muted-foreground" strokeWidth={1.5} />
      </div>
      <h3 className="mt-3.5 text-sm font-medium text-foreground">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
        {description}
      </p>
      {actionLabel && onAction && (
        <div className="mt-4">
          <Button variant="outline" size="sm" onClick={onAction} className="text-sm">
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
