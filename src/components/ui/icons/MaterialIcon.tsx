import { cn } from "@/lib/utils";

interface MaterialIconProps {
  /** The Material Symbols icon name (e.g. "cake", "favorite") */
  name: string;
  /** Whether to use the filled variant (1) or outlined (0). Default: 0 */
  fill?: 0 | 1;
  /** Additional CSS class names */
  className?: string;
  /** Accessible label. If decorative, pass aria-hidden instead */
  "aria-label"?: string;
  /** Mark as decorative (hidden from screen readers) */
  "aria-hidden"?: boolean;
}

/**
 * Renders a Material Symbols Outlined icon.
 * Requires the Material Symbols font loaded in the document head.
 *
 * @example
 * <MaterialIcon name="cake" fill={1} className="text-mk-primary" />
 */
export function MaterialIcon({
  name,
  fill = 0,
  className,
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden = !ariaLabel,
}: MaterialIconProps) {
  return (
    <span
      className={cn("material-symbols-outlined select-none", className)}
      style={{ fontVariationSettings: `'FILL' ${fill}` }}
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
      role={ariaLabel ? "img" : undefined}
    >
      {name}
    </span>
  );
}
