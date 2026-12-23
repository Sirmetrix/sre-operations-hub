import { cn } from "@/lib/utils";
import { LOGO_TRANSPARENT } from "@/lib/logo-image";

/**
 * Official SHRII RAM ENTERPRISESZ logo.
 * Default: transparent-background version, no white square (light header).
 * `tile`: original white-background logo on a white tile, for dark
 * backgrounds (footer) where the dark logo text would not read.
 */
export function Logo({
  className,
  size = "md",
  tile = false,
}: {
  className?: string;
  size?: "md" | "lg";
  tile?: boolean;
}) {
  if (tile) {
    return (
      <span className={cn("inline-flex items-center rounded-sm bg-white p-1", className)}>
        <img
          src="/images/branding/shrii-ram-logo.png"
          alt="SHRII RAM ENTERPRISESZ — Quality You Can Trust"
          width={640}
          height={640}
          className={cn("w-auto object-contain", size === "lg" ? "h-32" : "h-14")}
        />
      </span>
    );
  }
  return (
    <span className={cn("inline-flex items-center", className)}>
      <img
        src={LOGO_TRANSPARENT}
        alt="SHRII RAM ENTERPRISESZ — Quality You Can Trust"
        width={256}
        height={257}
        className={cn("w-auto object-contain", size === "lg" ? "h-32" : "h-14")}
      />
    </span>
  );
}
