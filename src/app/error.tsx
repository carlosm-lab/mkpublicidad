"use client";

import { useEffect } from "react";
import { MaterialIcon } from "@/components/ui/icons/MaterialIcon";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="bg-mk-background flex h-screen w-full flex-col items-center justify-center p-4 text-center font-sans">
      <h2 className="text-mk-error mb-2 text-2xl font-bold drop-shadow-[0_0_10px_rgba(255,180,171,0.3)]">
        ¡Algo salió mal!
      </h2>
      <p className="text-mk-on-surface-variant mb-6 max-w-[448px]">
        Ha ocurrido un error inesperado. Por favor, intenta de nuevo o vuelve al
        inicio.
      </p>
      <button
        onClick={() => reset()}
        className="bg-mk-primary text-mk-on-primary hover:bg-mk-primary-fixed font-label-md text-label-md py-sm px-lg gap-xs flex cursor-pointer items-center rounded-full font-bold shadow-[0_0_20px_rgba(242,202,80,0.6)] transition-all"
      >
        Intentar de nuevo
        <MaterialIcon
          name="arrow_forward"
          fill={1}
          className="text-sm"
          aria-hidden
        />
      </button>
    </div>
  );
}
