"use client";

import { cn } from "@/lib/utils";
import { MaterialIcon } from "@/components/ui/icons/MaterialIcon";
import Image from "next/image";

interface ServicesSectionMobileProps {
  className?: string;
}

/**
 * Mobile Services Section matching prototypes/mobile.html.
 * Bento grid layout using responsive absolute overlays and Material Symbols icons.
 */
export function ServicesSectionMobile({
  className,
}: ServicesSectionMobileProps) {
  return (
    <section
      className={cn(
        "py-xl max-w-container-max px-gutter relative mx-auto",
        className
      )}
    >
      {/* Section Header */}
      <div className="mb-xl text-center">
        <h2 className="font-display-lg text-display-lg text-mk-on-surface mb-sm">
          Nuestros Servicios
        </h2>
        <div className="via-mk-primary mx-auto h-1 w-24 bg-gradient-to-r from-transparent to-transparent" />
      </div>

      {/* Bento Grid */}
      <div className="gap-md md:gap-lg grid auto-rows-[300px] grid-cols-1 md:grid-cols-12">
        {/* Service 1: Large Span */}
        <div className="glass-card group relative overflow-hidden rounded-xl md:col-span-8">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXSALTo0ziRs8-fL24uHw9tYhISlq2cePEmsT_-LtnvQkzFNsjZI3Jvj1Jf8FH0cRH_cOilEDUBd8fb79jrOQrO4vWJ16L5KhSUgVnHzwlU9WGmG-yj4NAJxdO_alCNcNJNWoOs7tKZsUzXIx08JPrq2iaKC70sq7WkTav69nH3J-O-WLsTq1ucUWKP7dhnSN9V65cxsV_MftvTgKuD4ASBbOflh4IQrmnYFPu4mtaOpJCZvhcHcHK_1_D-_ONoAU5638vbe4QZdew"
            alt="Organización de Eventos"
            fill
            className="h-full w-full object-cover opacity-50 transition-opacity duration-500 group-hover:opacity-70"
            sizes="(min-width: 768px) 66vw, 100vw"
          />
          <div className="from-mk-background via-mk-background/40 absolute inset-0 bg-gradient-to-t to-transparent" />
          <div className="p-md absolute bottom-0 left-0 w-full">
            <MaterialIcon
              name="event_available"
              fill={1}
              className="text-mk-primary mb-xs block"
              aria-hidden
            />
            <h3 className="font-headline-lg text-headline-lg mb-xs text-white">
              Organización de Eventos
            </h3>
            <p className="font-body-md text-body-md text-mk-on-surface-variant max-w-[448px]">
              Planificación integral para que disfrutes sin preocupaciones.
            </p>
          </div>
          {/* Hover Glow */}
          <div className="group-hover:border-mk-primary/30 pointer-events-none absolute inset-0 rounded-xl border-2 border-transparent transition-colors" />
        </div>

        {/* Service 2: Square */}
        <div className="glass-card group neon-glow-blue relative overflow-hidden rounded-xl md:col-span-4">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlJVFocBegnb0hCZOM4TYe2ff6qpkckZiXvbo3ejLJys7f8h4VTlBQSo-CMzBsG-3GlZ3SEDyJI1zOtXg8zMkxdiNg08skU_WLWjOIOp5KGtzhJyziJ4BObkaQGC7c6pmsV0wO93pFh5OkFUWbik4pnXxBDqNEKlYbzwwU7EdFN5hiJ3IogfeHkaK8QAkXGg34XsrKocm-ObJo_pKtwDR56Z4dhJna3sx6FC0VaoDMzXl00dvkhY9-ScKCO32ud9_4lpyqTGc86gWA"
            alt="Animación y Sonido Profesional"
            fill
            className="h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
            sizes="(min-width: 768px) 33vw, 100vw"
          />
          <div className="from-mk-background absolute inset-0 bg-gradient-to-t to-transparent" />
          <div className="p-md absolute bottom-0 left-0 w-full">
            <h3 className="font-headline-md text-headline-md mb-xs text-white">
              Animación y Sonido
            </h3>
            <p className="font-body-md text-body-md text-mk-on-surface-variant text-sm">
              Equipos de alta fidelidad.
            </p>
          </div>
        </div>

        {/* Service 3: Square */}
        <div className="glass-card group neon-glow-pink relative overflow-hidden rounded-xl md:col-span-4">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXSALTo0ziRs8-fL24uHw9tYhISlq2cePEmsT_-LtnvQkzFNsjZI3Jvj1Jf8FH0cRH_cOilEDUBd8fb79jrOQrO4vWJ16L5KhSUgVnHzwlU9WGmG-yj4NAJxdO_alCNcNJNWoOs7tKZsUzXIx08JPrq2iaKC70sq7WkTav69nH3J-O-WLsTq1ucUWKP7dhnSN9V65cxsV_MftvTgKuD4ASBbOflh4IQrmnYFPu4mtaOpJCZvhcHcHK_1_D-_ONoAU5638vbe4QZdew"
            alt="Decoraciones"
            fill
            className="h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
            sizes="(min-width: 768px) 33vw, 100vw"
          />
          <div className="from-mk-background absolute inset-0 bg-gradient-to-t to-transparent" />
          <div className="p-md absolute bottom-0 left-0 w-full">
            <h3 className="font-headline-md text-headline-md mb-xs text-white">
              Decoraciones
            </h3>
            <p className="font-body-md text-body-md text-mk-on-surface-variant text-sm">
              Ambientes elegantes y personalizados.
            </p>
          </div>
        </div>

        {/* Service 4: Square */}
        <div className="glass-card group relative overflow-hidden rounded-xl md:col-span-4">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSouMkoT4BVJrQBH0u0qhpkyTTzjFMMztuw7uSyHDzku0aFMHuJpTuS7KSssFnAFVv8tGvCLmDe1TQD5haQDLbFd0UoenVTFR9dgqN0uZ8rjww5DI-Bs2Mv57X7gsuzFuSILfO_7PfaENP0tI5F1PW8H3j6yJanC9hJyTA_ib8mhbx8DwwtEmxKUUdk751yhAvJsJ0RDEYIWO1hbSSIRXyg61iKJ5tnlvaUxpI1gArSYi2_bjy2wN9iSS265oZ2N7zrHq-df7OiP5g"
            alt="Fotografía"
            fill
            className="h-full w-full object-cover opacity-50 transition-opacity duration-500 group-hover:opacity-80"
            sizes="(min-width: 768px) 33vw, 100vw"
          />
          <div className="from-mk-background absolute inset-0 bg-gradient-to-t to-transparent" />
          <div className="p-md absolute bottom-0 left-0 w-full">
            <div className="flex items-end justify-between">
              <div className="min-w-0 flex-1">
                <h3 className="font-headline-md text-headline-md mb-xs text-white">
                  Fotografía
                </h3>
                <p className="font-body-md text-body-md text-mk-on-surface-variant text-sm">
                  Capturamos cada instante.
                </p>
              </div>
              <MaterialIcon
                name="photo_camera"
                fill={0}
                className="text-mk-primary shrink-0 text-3xl"
                aria-hidden
              />
            </div>
          </div>
        </div>

        {/* Service 5: Square (bottom border) */}
        <div className="glass-card group border-mk-primary/50 relative overflow-hidden rounded-xl border-b-2 md:col-span-4">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlJVFocBegnb0hCZOM4TYe2ff6qpkckZiXvbo3ejLJys7f8h4VTlBQSo-CMzBsG-3GlZ3SEDyJI1zOtXg8zMkxdiNg08skU_WLWjOIOp5KGtzhJyziJ4BObkaQGC7c6pmsV0wO93pFh5OkFUWbik4pnXxBDqNEKlYbzwwU7EdFN5hiJ3IogfeHkaK8QAkXGg34XsrKocm-ObJo_pKtwDR56Z4dhJna3sx6FC0VaoDMzXl00dvkhY9-ScKCO32ud9_4lpyqTGc86gWA"
            alt="DJ en Vivo"
            fill
            className="h-full w-full object-cover opacity-50 transition-opacity duration-500 group-hover:opacity-70"
            sizes="(min-width: 768px) 33vw, 100vw"
          />
          <div className="from-mk-background via-mk-background/50 absolute inset-0 bg-gradient-to-t to-transparent" />
          <div className="p-md absolute bottom-0 left-0 flex w-full flex-col items-center text-center">
            <MaterialIcon
              name="graphic_eq"
              fill={1}
              className="text-mk-primary mb-sm shrink-0 text-4xl"
              aria-hidden
            />
            <h3 className="font-headline-md text-headline-md text-white">
              DJ en Vivo
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
