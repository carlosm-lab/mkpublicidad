"use client";

import { cn } from "@/lib/utils";
import { MaterialIcon } from "@/components/ui/icons/MaterialIcon";
import { siteConfig } from "@/config/site";

interface CTASectionMobileProps {
  className?: string;
}

/**
 * Mobile Call-to-Action Section matching prototypes/mobile.html.
 * Skewed overlay block with a large centered WhatsApp cotizar button.
 */
export function CTASectionMobile({ className }: CTASectionMobileProps) {
  return (
    <section className={cn("py-xl mt-xl relative", className)}>
      {/* Skewed background layer */}
      <div className="bg-mk-surface-container-high/50 absolute inset-0 z-0 origin-top-left skew-y-[-2deg]" />

      {/* Content Canvas */}
      <div className="px-gutter py-xl relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:text-display-lg mb-md text-white">
          ¿Listo para celebrar?
        </h2>
        <p className="font-body-lg text-body-lg text-mk-on-surface-variant mb-lg">
          Contáctanos y diseñemos juntos una experiencia única en El Salvador.
        </p>
        <a
          href={siteConfig.links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-mk-primary hover:bg-mk-primary-container text-mk-on-primary font-headline-md text-headline-md py-md px-xl gap-sm flex transform items-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(212,175,55,0.4)]"
        >
          Cotizar por WhatsApp
          <MaterialIcon
            name="arrow_forward"
            fill={1}
            aria-hidden
            className="text-lg md:text-2xl"
          />
        </a>
      </div>
    </section>
  );
}
