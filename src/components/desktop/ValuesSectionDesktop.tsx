"use client";

import { cn } from "@/lib/utils";

interface ValuesSectionDesktopProps {
  className?: string;
}

/**
 * Desktop Values Banner matching prototypes/code.html.
 * Uppercase text banner separated by gold bullet points.
 */
export function ValuesSectionDesktop({ className }: ValuesSectionDesktopProps) {
  return (
    <section
      className={cn(
        "px-gutter py-xl flex w-full flex-col items-center text-center",
        className
      )}
    >
      <p className="font-headline-md text-headline-md text-mk-on-surface tracking-widest uppercase opacity-80">
        Creatividad <span className="text-mk-primary mx-xs">•</span> Elegancia{" "}
        <span className="text-mk-primary mx-xs">•</span> Profesionalismo
      </p>
    </section>
  );
}
