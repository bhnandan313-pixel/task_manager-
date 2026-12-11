import React from "react";
import { cn } from "@/lib/utils";

/**
 * Card 14 - Perspective Flip Card
 * Uses rounded-2xl border radius and 3D depth with preserve-3d.
 */
export function PerspectiveFlipCard({
  className,
  frontClassName,
  backClassName,
  front,
  back,
  h = "h-[500px]",
  w = "w-[360px]",
}) {
  return (
    <div className={cn("group/p-card [perspective:2000px]", h, w, className)}>
      <div
        className={cn(
          "relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover/p-card:[transform:rotateY(180deg)]",
          "rounded-2xl"
        )}
      >
        {/* Front Face */}
        <div className="absolute inset-0 size-full rounded-2xl border border-border bg-card text-card-foreground [transform-style:preserve-3d] [backface-visibility:hidden]">
          <div
            className={cn(
              "size-full [transform-style:preserve-3d] p-3",
              frontClassName
            )}
          >
            {front}
          </div>
        </div>

        {/* Back Face */}
        <div className="absolute inset-0 size-full rounded-2xl border border-border bg-card text-card-foreground [transform-style:preserve-3d] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div
            className={cn(
              "size-full [transform-style:preserve-3d] p-8 text-center flex flex-col items-center justify-center",
              backClassName
            )}
          >
            {back}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerspectiveFlipCard;
