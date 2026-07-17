import type { ReactNode } from "react";

type FocusPageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  status?: ReactNode;
  action?: ReactNode;
};

export function FocusPageHeader({
  action,
  description,
  eyebrow,
  status,
  title,
}: FocusPageHeaderProps) {
  return (
    <header className="flex min-w-0 flex-wrap items-start justify-between gap-4">
      <div className="min-w-0 max-w-3xl">
        {eyebrow ? (
          <p className="mb-1 text-sm font-semibold text-[var(--sh-brand-600)]">{eyebrow}</p>
        ) : null}
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <h1 className="break-words text-2xl font-bold text-[var(--sh-ink-strong)] md:text-[28px]">
            {title}
          </h1>
          {status}
        </div>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm text-[var(--sh-ink-muted)] md:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="flex shrink-0 items-center gap-2">{action}</div> : null}
    </header>
  );
}
