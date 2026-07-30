import type { ReactNode } from "react";

export function SectionHeader({
  eyebrow,
  title,
  action,
  size = "lg",
}: {
  eyebrow: string;
  title: string;
  action?: ReactNode;
  size?: "lg" | "sm";
}) {
  return (
    <header className="mb-8">
      <div className="flex items-center gap-4">
        <span className="eyebrow shrink-0 text-muted-foreground">{eyebrow}</span>
        <span className="h-px flex-1 bg-rule" aria-hidden="true" />
      </div>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h2 className={size === "lg" ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"}>{title}</h2>
        {action}
      </div>
    </header>
  );
}

export function Section({
  surface,
  children,
  id,
  className = "",
}: {
  surface: "fog" | "paper" | "ink" | "navy";
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      data-surface={surface}
      className={`py-14 md:py-24 ${className}`}
    >
      <div className="shell">{children}</div>
    </section>
  );
}
