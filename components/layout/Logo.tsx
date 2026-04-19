import Link from "next/link";
import { cn } from "@/lib/utils";
import { LOCATION } from "@/lib/config";

type LogoProps = {
  variant?: "light" | "dark";
  className?: string;
};

function DetectorIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={cn("h-8 w-8 shrink-0", className)}
      aria-hidden="true"
    >
      <ellipse
        cx="14"
        cy="30"
        rx="10"
        ry="6.5"
        stroke="currentColor"
        strokeWidth="2"
        transform="rotate(-15, 14, 30)"
      />
      <line
        x1="20"
        y1="26"
        x2="34"
        y2="6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M 33 7 Q 37 3 38 9 L 36 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export default function Logo({ variant = "dark", className }: LogoProps) {
  const isDark = variant === "dark";
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5", className)}>
      <DetectorIcon
        className={isDark ? "text-bush-600" : "text-gold-500"}
      />
      <div>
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
      </div>
    </Link>
  );
}
