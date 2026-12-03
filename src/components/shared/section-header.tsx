import * as React from "react";

interface SectionHeaderProps {
  index?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  index,
  title,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <div className="flex items-center gap-2">
        {index && (
          <span className="font-mono text-xs tabular-nums text-emerald-600 dark:text-emerald-400">
            {index} /
          </span>
        )}
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {title}
        </h2>
      </div>
      {description && (
        <p className="text-sm text-foreground/90 sm:text-base font-medium tracking-tight">
          {description}
        </p>
      )}
    </div>
  );
}
