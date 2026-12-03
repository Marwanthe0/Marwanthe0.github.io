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
    <div className={`flex flex-col gap-2 ${className}`}>
      <div className="flex items-center gap-2">
        {index && (
          <span className="font-mono text-sm tabular-nums text-emerald-600 dark:text-emerald-400">
            {index} /
          </span>
        )}
        <h2 className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
          {title}
        </h2>
      </div>
      {description && (
        <p className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
          {description}
        </p>
      )}
    </div>
  );
}
