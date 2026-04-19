import { cn } from "@/lib/utils";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  bg?: string;
  id?: string;
};

export default function Section({ children, className, bg, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-16 md:py-24", bg, className)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
