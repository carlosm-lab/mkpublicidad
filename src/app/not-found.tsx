import Link from "next/link";
import { MaterialIcon } from "@/components/ui/icons/MaterialIcon";

export default function NotFound() {
  return (
    <div className="bg-mk-background flex h-screen w-full flex-col items-center justify-center p-4 text-center font-sans">
      <h2 className="text-mk-primary mb-2 text-9xl font-extrabold drop-shadow-[0_0_15px_rgba(242,202,80,0.4)]">
        404
      </h2>
      <p className="text-mk-on-surface-variant mb-6 text-lg font-medium">
        Página no encontrada.
      </p>
      <Link
        href="/"
        className="bg-mk-primary text-mk-on-primary hover:bg-mk-primary-fixed font-label-md text-label-md py-sm px-lg gap-xs flex items-center rounded-full font-bold shadow-[0_0_20px_rgba(242,202,80,0.6)] transition-all"
      >
        Volver al inicio
        <MaterialIcon
          name="arrow_forward"
          fill={1}
          className="text-sm"
          aria-hidden
        />
      </Link>
    </div>
  );
}
