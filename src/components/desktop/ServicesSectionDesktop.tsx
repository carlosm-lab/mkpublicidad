"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";

interface ServicesSectionDesktopProps {
  className?: string;
}

const DESKTOP_SERVICES = [
  {
    title: "Organización de Eventos",
    description: "Nos encargamos de todo para que tú solo disfrutes.",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBXSALTo0ziRs8-fL24uHw9tYhISlq2cePEmsT_-LtnvQkzFNsjZI3Jvj1Jf8FH0cRH_cOilEDUBd8fb79jrOQrO4vWJ16L5KhSUgVnHzwlU9WGmG-yj4NAJxdO_alCNcNJNWoOs7tKZsUzXIx08JPrq2iaKC70sq7WkTav69nH3J-O-WLsTq1ucUWKP7dhnSN9V65cxsV_MftvTgKuD4ASBbOflh4IQrmnYFPu4mtaOpJCZvhcHcHK_1_D-_ONoAU5638vbe4QZdew",
    imageAlt: "Organización de Eventos — MK Publicidad",
    glowClass: "neon-glow-desktop-pink",
  },
  {
    title: "Animación y Sonido Profesional",
    description: "El mejor ambiente con equipos de alta calidad.",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDlJVFocBegnb0hCZOM4TYe2ff6qpkckZiXvbo3ejLJys7f8h4VTlBQSo-CMzBsG-3GlZ3SEDyJI1zOtXg8zMkxdiNg08skU_WLWjOIOp5KGtzhJyziJ4BObkaQGC7c6pmsV0wO93pFh5OkFUWbik4pnXxBDqNEKlYbzwwU7EdFN5hiJ3IogfeHkaK8QAkXGg34XsrKocm-ObJo_pKtwDR56Z4dhJna3sx6FC0VaoDMzXl00dvkhY9-ScKCO32ud9_4lpyqTGc86gWA",
    imageAlt: "Animación y Sonido Profesional — MK Publicidad",
    glowClass: "neon-glow-desktop-blue",
  },
  {
    title: "Decoraciones",
    description: "Transformamos espacios en lugares mágicos.",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBXSALTo0ziRs8-fL24uHw9tYhISlq2cePEmsT_-LtnvQkzFNsjZI3Jvj1Jf8FH0cRH_cOilEDUBd8fb79jrOQrO4vWJ16L5KhSUgVnHzwlU9WGmG-yj4NAJxdO_alCNcNJNWoOs7tKZsUzXIx08JPrq2iaKC70sq7WkTav69nH3J-O-WLsTq1ucUWKP7dhnSN9V65cxsV_MftvTgKuD4ASBbOflh4IQrmnYFPu4mtaOpJCZvhcHcHK_1_D-_ONoAU5638vbe4QZdew",
    imageAlt: "Decoraciones para eventos — MK Publicidad",
    glowClass: "neon-glow-desktop-gold",
  },
  {
    title: "Fotografía",
    description: "Capturamos los mejores momentos de tu celebración.",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBSouMkoT4BVJrQBH0u0qhpkyTTzjFMMztuw7uSyHDzku0aFMHuJpTuS7KSssFnAFVv8tGvCLmDe1TQD5haQDLbFd0UoenVTFR9dgqN0uZ8rjww5DI-Bs2Mv57X7gsuzFuSILfO_7PfaENP0tI5F1PW8H3j6yJanC9hJyTA_ib8mhbx8DwwtEmxKUUdk751yhAvJsJ0RDEYIWO1hbSSIRXyg61iKJ5tnlvaUxpI1gArSYi2_bjy2wN9iSS265oZ2N7zrHq-df7OiP5g",
    imageAlt: "Fotografía profesional de eventos — MK Publicidad",
    glowClass: "neon-glow-desktop-pink",
  },
  {
    title: "DJ en Vivo",
    description: "Música espectacular para mantener la pista llena.",
    imageSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDlJVFocBegnb0hCZOM4TYe2ff6qpkckZiXvbo3ejLJys7f8h4VTlBQSo-CMzBsG-3GlZ3SEDyJI1zOtXg8zMkxdiNg08skU_WLWjOIOp5KGtzhJyziJ4BObkaQGC7c6pmsV0wO93pFh5OkFUWbik4pnXxBDqNEKlYbzwwU7EdFN5hiJ3IogfeHkaK8QAkXGg34XsrKocm-ObJo_pKtwDR56Z4dhJna3sx6FC0VaoDMzXl00dvkhY9-ScKCO32ud9_4lpyqTGc86gWA",
    imageAlt: "DJ en Vivo para eventos — MK Publicidad",
    glowClass: "neon-glow-desktop-blue",
  },
];

/**
 * Desktop Services Section matching prototypes/code.html.
 * Renders a 2-column grid with vertical cards (image top, content bottom).
 */
export function ServicesSectionDesktop({
  className,
}: ServicesSectionDesktopProps) {
  return (
    <section
      className={cn(
        "px-gutter py-xl gap-lg flex w-full flex-col items-center",
        className
      )}
    >
      <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-mk-primary text-center">
        Nuestros Servicios
      </h2>
      <div className="max-w-container-max gap-md grid w-full grid-cols-1 md:grid-cols-2">
        {DESKTOP_SERVICES.map((service, idx) => (
          <div
            key={service.title}
            className={cn(
              "glass-card group relative flex flex-col overflow-hidden rounded-xl",
              service.glowClass,
              idx === 4 && "md:col-span-2"
            )}
          >
            {/* Image Wrapper */}
            <div className="relative h-48 w-full">
              <Image
                src={service.imageSrc}
                alt={service.imageAlt}
                fill
                className="object-cover object-center"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
            {/* Content */}
            <div
              className={cn(
                "p-md gap-sm flex flex-col",
                idx === 4 && "items-center text-center"
              )}
            >
              <h3 className="font-headline-md text-headline-md text-mk-on-surface">
                {service.title}
              </h3>
              <p className="font-body-md text-body-md text-mk-on-surface-variant">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
