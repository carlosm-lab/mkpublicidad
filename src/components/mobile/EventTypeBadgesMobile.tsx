"use client";

import { cn } from "@/lib/utils";
import { MaterialIcon } from "@/components/ui/icons/MaterialIcon";

interface EventTypeBadgesMobileProps {
  className?: string;
}

interface EventBadge {
  icon: string;
  label: string;
  iconColor: string;
  hoverBorder: string;
}

const EVENT_TYPES: EventBadge[] = [
  {
    icon: "cake",
    label: "Cumpleaños",
    iconColor: "text-mk-primary",
    hoverBorder: "hover:border-mk-primary/50",
  },
  {
    icon: "favorite",
    label: "Bodas",
    iconColor: "text-mk-secondary-container",
    hoverBorder: "hover:border-mk-secondary-container/50",
  },
  {
    icon: "stars",
    label: "Quinceaños",
    iconColor: "text-mk-tertiary-container",
    hoverBorder: "hover:border-mk-tertiary-container/50",
  },
  {
    icon: "business_center",
    label: "Eventos Corporativos",
    iconColor: "text-mk-primary",
    hoverBorder: "hover:border-mk-primary/50",
  },
];

/**
 * Mobile Event Types Section matching prototypes/mobile.html.
 * Row of horizontal glassmorphism pills containing Material symbols and background glows.
 */
export function EventTypeBadgesMobile({
  className,
}: EventTypeBadgesMobileProps) {
  return (
    <section
      className={cn(
        "py-xl bg-mk-surface-container-lowest relative overflow-hidden border-y border-white/5",
        className
      )}
    >
      {/* Subtle background glows */}
      <div className="bg-mk-secondary-container/10 pointer-events-none absolute top-1/2 left-1/4 h-64 w-64 -translate-y-1/2 rounded-full blur-[80px]" />
      <div className="bg-mk-tertiary-container/10 pointer-events-none absolute top-1/2 right-1/4 h-64 w-64 -translate-y-1/2 rounded-full blur-[80px]" />

      <div className="max-w-container-max px-gutter relative z-10 mx-auto">
        <div className="gap-sm md:gap-md flex flex-wrap justify-center">
          {EVENT_TYPES.map((event) => (
            <div
              key={event.label}
              className={cn(
                "glass-card px-lg py-sm gap-sm flex items-center rounded-full transition-colors",
                event.hoverBorder
              )}
            >
              <MaterialIcon
                name={event.icon}
                fill={1}
                className={event.iconColor}
                aria-hidden
              />
              <span className="font-headline-md text-headline-md text-mk-on-surface">
                {event.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
