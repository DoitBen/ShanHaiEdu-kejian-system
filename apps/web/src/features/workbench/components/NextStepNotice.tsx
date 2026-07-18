import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function NextStepNotice({
  detail,
  label,
  to,
}: {
  detail: string;
  label: string;
  to: string;
}) {
  return (
    <div className="mt-2 flex min-h-8 w-fit max-w-full items-center gap-2 rounded-[var(--sh-radius-sm)] border border-[var(--sh-brand-100)] bg-[var(--sh-brand-50)] px-2.5 py-1.5 text-xs">
      <p className="min-w-0 flex-1 truncate text-[var(--sh-ink-muted)]">
        <span className="hidden font-medium text-[var(--sh-ink-default)] sm:inline">{detail}</span>
      </p>
      <Link
        className="ml-auto inline-flex min-h-7 shrink-0 items-center gap-1 rounded-[var(--sh-radius-sm)] px-2 font-semibold text-[var(--sh-brand-700)] hover:bg-[var(--sh-surface-elevated)]"
        to={to}
      >
        {label}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}
