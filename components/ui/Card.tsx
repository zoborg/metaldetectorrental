import { cn } from "@/lib/utils";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  bg?: string;
};

export default function Card({ children, className, bg }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-sand-200 p-6",
        bg || "bg-white",
        className
      )}
    >
      {children}
    </div>
  );
}
