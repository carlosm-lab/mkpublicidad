"use client";

import { useEffect, useState } from "react";
import { handlers } from "./handlers";

export function MSWProvider({ children }: { children: React.ReactNode }) {
  const hasHandlers = handlers.length > 0;

  const [ready, setReady] = useState(() => {
    // Si no estamos en desarrollo, no hay handlers, o estamos en el servidor: listos de inmediato
    if (process.env.NODE_ENV !== "development") return true;
    if (!hasHandlers) return true;
    if (typeof window === "undefined") return false;
    return false;
  });

  useEffect(() => {
    if (
      hasHandlers &&
      typeof window !== "undefined" &&
      process.env.NODE_ENV === "development"
    ) {
      const init = async () => {
        const { worker } = await import("./browser");
        await worker.start({ onUnhandledRequest: "bypass" });
        setReady(true);
      };
      init();
    }
  }, [hasHandlers]);

  if (!ready && process.env.NODE_ENV === "development") {
    return null;
  }

  return <>{children}</>;
}
