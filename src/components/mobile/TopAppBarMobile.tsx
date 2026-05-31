"use client";

import { cn } from "@/lib/utils";
import { MaterialIcon } from "@/components/ui/icons/MaterialIcon";
import { siteConfig } from "@/config/site";

interface TopAppBarMobileProps {
  className?: string;
}

/**
 * Mobile Top Navigation Bar matching prototypes/mobile.html.
 * Fixed header containing branding, chat icon, and WhatsApp button.
 */
export function TopAppBarMobile({ className }: TopAppBarMobileProps) {
  return (
    <header
      className={cn(
        "full-width bg-background/80 dark:bg-background/80 fixed top-0 z-50 w-full shadow-md backdrop-blur-md",
        className
      )}
    >
      <div className="px-gutter h-xl max-w-container-max mx-auto flex w-full items-center justify-between">
        <div className="font-headline-md text-headline-md text-mk-primary dark:text-mk-primary font-bold tracking-tight">
          MK Publicidad y Eventos
        </div>
        <div className="gap-md flex items-center">
          <button
            type="button"
            className="text-mk-on-surface dark:text-mk-on-surface hover:text-mk-primary-container transition-all duration-300"
            aria-label="Abrir chat"
          >
            <MaterialIcon name="chat" fill={0} />
          </button>
          <a
            href={siteConfig.links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-mk-primary-container text-mk-on-primary-container px-md py-sm font-label-md text-label-md neon-glow-gold gap-xs flex items-center rounded-full transition-all hover:brightness-110"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
