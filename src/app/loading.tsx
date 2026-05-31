export default function Loading() {
  return (
    <div className="bg-mk-background flex h-screen w-full items-center justify-center font-sans">
      <div className="flex flex-col items-center gap-4" role="status" aria-live="polite">
        <div className="border-mk-primary h-8 w-8 animate-spin rounded-full border-4 border-t-transparent"></div>
        <p className="text-mk-on-surface-variant font-label-md text-label-md">
          Cargando...
        </p>
      </div>
    </div>
  );
}
