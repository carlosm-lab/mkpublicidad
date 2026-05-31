"use client";

import { cn } from "@/lib/utils";
import { MaterialIcon } from "@/components/ui/icons/MaterialIcon";
import { WhatsAppIcon } from "@/components/ui/icons/WhatsAppIcon";
import { siteConfig } from "@/config/site";

interface FooterMobileProps {
  className?: string;
}

/**
 * Mobile Footer Component matching prototypes/mobile.html.
 * Includes brand, circular social links, location badge, legal links, and copyrights.
 */
export function FooterMobile({ className }: FooterMobileProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={cn(
        "bg-mk-background dark:bg-mk-background full-width py-md bg-mk-surface-container-lowest dark:bg-mk-surface-container-lowest px-gutter max-w-container-max flat no shadows mx-auto mt-auto flex w-full flex-col items-center justify-between border-t border-white/5 md:flex-row",
        className
      )}
    >
      {/* Brand */}
      <div className="font-headline-md text-headline-md text-mk-primary dark:text-mk-primary mb-md font-bold md:mb-0">
        MK Publicidad y Eventos
      </div>

      {/* Social + Location */}
      <div className="gap-md mb-md flex items-center md:mb-0">
        <a
          href={siteConfig.links.whatsapp}
          className="text-mk-on-surface-variant hover:text-mk-primary-container bg-mk-surface-container hover:bg-mk-surface-container-high hover-shadow-social-gold flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300"
          aria-label="Chatear por WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
        <a
          href={siteConfig.links.instagram}
          className="text-mk-on-surface-variant hover:text-mk-secondary-container bg-mk-surface-container hover:bg-mk-surface-container-high hover-shadow-social-pink flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300"
          aria-label="Visitar Instagram"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MaterialIcon name="photo_camera" aria-hidden className="text-2xl" />
        </a>
        <a
          href={siteConfig.links.facebook}
          className="text-mk-on-surface-variant hover:text-mk-tertiary-container bg-mk-surface-container hover:bg-mk-surface-container-high hover-shadow-social-blue flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300"
          aria-label="Visitar Facebook"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MaterialIcon name="thumb_up" aria-hidden className="text-2xl" />
        </a>
        <div className="gap-xs text-mk-on-surface-variant ml-sm bg-mk-surface-container px-sm py-xs flex items-center rounded-full">
          <MaterialIcon name="location_on" className="text-sm" aria-hidden />
          <span className="font-label-md text-label-md">El Salvador</span>
        </div>
      </div>

      {/* Legal & Copyright */}
      <div className="gap-xs flex flex-col items-center md:items-end">
        <div className="gap-md flex">
          <a
            href="/privacidad"
            className="font-label-md text-label-md text-mk-on-surface-variant dark:text-mk-on-surface-variant hover:text-mk-primary transition-colors duration-300"
          >
            Privacidad
          </a>
          <a
            href="/terminos"
            className="font-label-md text-label-md text-mk-on-surface-variant dark:text-mk-on-surface-variant hover:text-mk-primary transition-colors duration-300"
          >
            Términos de Servicio
          </a>
        </div>
        <p className="font-body-md text-body-md text-mk-on-surface-variant/50 mt-xs text-sm">
          © {currentYear} MK Publicidad y Eventos. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
