import type { ReactNode } from "react";

type FocusPageHeaderProps = {
  eyebrow?: string;
  hideEyebrow?: boolean;
  title: string;
  description?: string;
  status?: ReactNode;
  action?: ReactNode;
};

export function FocusPageHeader({
  action,
  description,
  eyebrow,
  hideEyebrow = false,
  status,
  title,
}: FocusPageHeaderProps) {
  return (
    <header className="flex min-w-0 flex-wrap items-start justify-between gap-3">
      <div className="min-w-0 max-w-3xl">
        {eyebrow && !hideEyebrow ? (
          <p className="mb-1 text-xs font-semibold text-[var(--sh-brand-600)]">{eyebrow}</p>
        ) : eyebrow ? (
          <span className="sr-only">{eyebrow}</span>
        ) : null}
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <h1 className="break-words text-[22px] font-semibold leading-tight text-[var(--sh-ink-strong)] md:text-[24px]">
            {title}
          </h1>
          {status}
        </div>
        {description ? (
          <p className="mt-1 max-w-2xl text-xs leading-5 text-[var(--sh-ink-muted)] md:text-sm">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="flex shrink-0 items-center gap-2">{action}</div> : null}
    </header>
  );
}
