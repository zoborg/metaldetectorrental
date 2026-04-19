import Link from "next/link";
import { cn } from "@/lib/utils";
import { LOCATION } from "@/lib/config";

type LogoProps = {
  variant?: "light" | "dark";
  className?: string;
};

export default function Logo({ variant = "dark", className }: LogoProps) {
  const isDark = variant === "dark";
  return (
    <Link href="/" className={cn("inline-block", className)}>
      <div
        className={cn(
          "font-display font-semibold tracking-[0.05em] text-lg leading-tight",
          isDark ? "text-earth-900" : "text-sand-50"
        )}
      >
        METAL DETECTOR HIRE
      </div>
      <div
        className={cn(
          "font-body font-medium text-xs tracking-wider uppercase",
          isDark ? "text-surf-600" : "text-gold-500"
        )}
      >
        {LOCATION.shortName} · Sydney
      </div>
    </Link>
  );
}
