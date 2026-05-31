"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";

interface HeroSectionMobileProps {
  className?: string;
}

/**
 * Mobile Hero Section matching prototypes/mobile.html.
 * Centered layout featuring El Salvador location badge, gold text gradient title,
 * subtitle, and background glows behind the value chips.
 */
export function HeroSectionMobile({ className }: HeroSectionMobileProps) {
  return (
    <section
      className={cn(
        "relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden",
        className
      )}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/event_hero_mobile_bg.png"
          alt="Decoración espectacular para bodas y quinceaños con luces doradas y telas elegantes — MK Publicidad"
          fill
          className="h-full w-full object-cover object-center opacity-60"
          priority
          sizes="100vw"
        />
        {/* Gradient Overlay */}
        <div className="from-mk-background via-mk-background/60 absolute inset-0 bg-gradient-to-t to-transparent" />
      </div>

      {/* Content */}
      <div className="px-gutter gap-lg relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Location Badge */}
        <div className="gap-sm px-md py-xs border-mk-primary/30 bg-mk-surface-container/50 mb-sm inline-flex items-center rounded-full border backdrop-blur-sm">
          <span className="bg-mk-primary h-2 w-2 animate-pulse rounded-full" />
          <span className="font-label-md text-label-md text-mk-primary tracking-widest uppercase">
            El Salvador
          </span>
        </div>

        {/* Title */}
        <h1 className="font-display-lg text-display-lg text-gradient-gold font-bold drop-shadow-2xl md:text-[64px] md:leading-[1.1]">
          MK Publicidad y<br />
          Eventos Sociales
        </h1>

        {/* Subtitle */}
        <p className="font-headline-md text-headline-md text-mk-on-surface-variant mx-auto max-w-2xl">
          ¡Hacemos de tu evento algo inolvidable!
        </p>

        <div className="mt-md gap-md flex flex-wrap justify-center">
          <span className="px-md py-sm bg-mk-surface-container-high font-label-md text-label-md text-mk-on-surface shadow-chip-pink shadow-chip-pink-hover cursor-default rounded-full border border-white/10 transition-all">
            Creatividad
          </span>
          <span className="px-md py-sm bg-mk-surface-container-high font-label-md text-label-md text-mk-on-surface shadow-chip-blue shadow-chip-blue-hover cursor-default rounded-full border border-white/10 transition-all">
            Elegancia
          </span>
          <span className="px-md py-sm bg-mk-surface-container-high font-label-md text-label-md text-mk-on-surface shadow-chip-gold shadow-chip-gold-hover cursor-default rounded-full border border-white/10 transition-all">
            Profesionalismo
          </span>
        </div>
      </div>
    </section>
  );
}
