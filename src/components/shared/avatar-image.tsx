"use client";

import * as React from "react";
import Image from "next/image";
import { personalInfo } from "@/data/personal";
import { cn } from "cn";

interface AvatarImageProps {
  className?: string;
  sizes?: string;
}

/** Renders the avatar image with an initials fallback on error. */
export function AvatarImage({
  className,
  sizes = "80px",
}: AvatarImageProps) {
  const [imgError, setImgError] = React.useState(false);

  const initials = personalInfo.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={cn(
        "relative size-16 shrink-0 overflow-hidden rounded-lg border border-border bg-muted",
        className
      )}
    >
      <span className="absolute inset-0 flex items-center justify-center font-mono text-base font-semibold text-muted-foreground select-none">
        {initials}
      </span>

      {!imgError && (
        <Image
          src={personalInfo.avatarUrl}
          alt={`${personalInfo.name} profile photo`}
          fill
          className="object-cover object-top"
          sizes={sizes}
          loading="eager"
          onError={() => setImgError(true)}
        />
      )}
    </div>
  );
}
