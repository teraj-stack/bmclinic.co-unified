import type { LucideIcon, LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Unified icon preset for the /plasma page.
 *
 * Defaults:
 *  - size: 20
 *  - strokeWidth: 1.5
 *  - tone: "primary" → text-primary  (accent / highlighted)
 *          "muted"   → text-muted-foreground (inline / secondary)
 *
 * Built for the `plasma-surface` background — both tones keep
 * AA contrast in light and dark mode without halos.
 *
 * Usage:
 *   import { Sparkles } from "lucide-react";
 *   <PlasmaIcon icon={Sparkles} />
 *   <PlasmaIcon icon={Sparkles} tone="muted" size={16} />
 */
export type PlasmaIconTone = "primary" | "muted";

export interface PlasmaIconProps extends Omit<LucideProps, "ref"> {
  icon: LucideIcon;
  tone?: PlasmaIconTone;
}

export function PlasmaIcon({
  icon: Icon,
  tone = "primary",
  size = 20,
  strokeWidth = 1.5,
  className,
  ...rest
}: PlasmaIconProps) {
  return (
    <Icon
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden={rest["aria-label"] ? undefined : true}
      className={cn(
        "shrink-0",
        tone === "primary" ? "text-primary" : "text-muted-foreground",
        className,
      )}
      {...rest}
    />
  );
}
