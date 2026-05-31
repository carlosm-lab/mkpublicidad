"use client";

import { cn } from "@/lib/utils";
import { MaterialIcon } from "@/components/ui/icons/MaterialIcon";
import { siteConfig } from "@/config/site";

interface ContactSectionDesktopProps {
  className?: string;
}

/**
 * Desktop Contact Block matching prototypes/code.html.
 * Glass-card surface acting as desktop page ender, social icon pills and cotizar button.
 */
export function ContactSectionDesktop({
  className,
}: ContactSectionDesktopProps) {
  return (
    <section
      className={cn(
        "px-gutter py-xl gap-lg glass-card relative flex w-full flex-col items-center overflow-hidden rounded-t-xl border-t-0",
        className
      )}
    >
      {/* Background glow orb */}
      <div className="bg-mk-primary/10 absolute bottom-0 -z-10 h-32 w-full blur-[40px]" />

      {/* Header */}
      <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-mk-primary text-center">
        ¡Hablemos!
      </h2>

      {/* Location */}
      <div className="gap-xs text-mk-on-surface-variant font-body-lg text-body-lg flex items-center">
        <MaterialIcon name="location_on" className="text-mk-primary" />
        El Salvador
      </div>

      {/* Social round buttons */}
      <div className="gap-md mt-sm flex">
        <a
          href={siteConfig.links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card text-mk-secondary hover:bg-mk-secondary shadow-social-pink flex h-12 w-12 items-center justify-center rounded-full transition-all hover:text-white"
          aria-label="Chatear con nosotros"
        >
          <MaterialIcon name="chat" />
        </a>
        <a
          href={siteConfig.links.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card text-mk-tertiary hover:bg-mk-tertiary shadow-social-blue flex h-12 w-12 items-center justify-center rounded-full transition-all hover:text-white"
          aria-label="Ver Instagram"
        >
          <MaterialIcon name="photo_camera" />
        </a>
        <a
          href={siteConfig.links.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card text-mk-primary hover:text-mk-on-primary hover:bg-mk-primary shadow-social-gold flex h-12 w-12 items-center justify-center rounded-full transition-all"
          aria-label="Ver Facebook"
        >
          <MaterialIcon name="thumb_up" />
        </a>
      </div>

      {/* Primary WhatsApp Action */}
      <a
        href={siteConfig.links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-md bg-mk-primary text-mk-on-primary font-label-md text-label-md py-sm px-md hover:bg-mk-primary-fixed gap-sm flex w-full max-w-[384px] items-center justify-center rounded-full font-bold shadow-[0_0_20px_rgba(242,202,80,0.6)] transition-colors"
      >
        Cotizar por WhatsApp
      </a>
    </section>
  );
}
