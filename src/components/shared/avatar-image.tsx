"use client";

import * as React from "react";
import Image from "next/image";
import { personalInfo } from "@/data/personal";

/** Renders the avatar image with an initials fallback on error. */
export function AvatarImage() {
  const [imgError, setImgError] = React.useState(false);

  const initials = personalInfo.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative size-20 overflow-hidden rounded-lg border border-border bg-muted sm:size-24">
      {/* Initials layer - always present, hidden by image on success */}
      <span className="absolute inset-0 flex items-center justify-center font-mono text-xl font-semibold text-muted-foreground select-none">
        {initials}
      </span>

      {/* Image layer */}
      {!imgError && (
        <Image
          src={personalInfo.avatarUrl}
          alt={`${personalInfo.name} profile photo`}
          fill
          className="object-cover"
          sizes="96px"
          loading="eager"
          onError={() => setImgError(true)}
        />
      )}
    </div>
  );
}
