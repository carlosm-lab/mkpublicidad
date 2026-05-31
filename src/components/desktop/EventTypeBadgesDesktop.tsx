"use client";

import { cn } from "@/lib/utils";

interface EventTypeBadgesDesktopProps {
  className?: string;
}

/**
 * Desktop Event Types Section matching prototypes/code.html.
 * Title and colored border-only pills (no icons, container bg-surface-container-highest).
 */
export function EventTypeBadgesDesktop({
  className,
}: EventTypeBadgesDesktopProps) {
  return (
    <section
      className={cn(
        "px-gutter py-lg gap-md bg-mk-surface-container-highest flex w-full flex-col items-center",
        className
      )}
    >
      <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-mk-primary text-center">
        Tipos de Eventos
      </h2>
      <div className="gap-sm max-w-container-max flex w-full flex-wrap justify-center">
        <span className="px-md py-sm border-mk-secondary text-mk-secondary font-label-md text-label-md shadow-badge-pink rounded-full border">
          Cumpleaños
        </span>
        <span className="px-md py-sm border-mk-tertiary text-mk-tertiary font-label-md text-label-md shadow-badge-blue rounded-full border">
          Bodas
        </span>
        <span className="px-md py-sm border-mk-primary text-mk-primary font-label-md text-label-md shadow-badge-gold rounded-full border">
          Quinceaños
        </span>
        <span className="px-md py-sm border-mk-secondary text-mk-secondary font-label-md text-label-md shadow-badge-pink rounded-full border">
          Eventos Corporativos
        </span>
      </div>
    </section>
  );
}
