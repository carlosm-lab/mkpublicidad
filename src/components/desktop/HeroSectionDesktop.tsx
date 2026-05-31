"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";

interface HeroSectionDesktopProps {
  className?: string;
}

/**
 * Desktop Hero Section matching prototypes/code.html.
 * Bottom-aligned layout with gold title drop-shadow and Montserrat fonts.
 */
export function HeroSectionDesktop({ className }: HeroSectionDesktopProps) {
  return (
    <header
      className={cn(
        "px-gutter pb-xl relative flex h-[80vh] w-full flex-col items-center justify-end overflow-hidden bg-[#000000]",
        className
      )}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/heromobile.png"
          alt="Evento elegante con iluminación dorada — MK Publicidad"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Gradient Overlay */}
        <div className="hero-gradient absolute inset-0 z-10" />
      </div>

      {/* Content */}
      <div className="max-w-container-max gap-sm relative z-20 flex w-full flex-col items-center text-center">
        <h1 className="font-display-lg text-display-lg text-mk-primary drop-shadow-title">
          MK Publicidad y Eventos Sociales
        </h1>
        <p className="font-headline-lg-mobile text-headline-lg-mobile text-mk-on-surface">
          ¡Hacemos de tu evento algo inolvidable!
        </p>
      </div>
    </header>
  );
}
