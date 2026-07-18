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
    <div className="mt-3 flex min-h-9 w-fit max-w-full flex-wrap items-center gap-2 rounded-[var(--sh-radius-sm)] border border-[var(--sh-brand-100)] bg-[var(--sh-brand-50)] px-3 py-2 text-xs">
      <p className="min-w-0 text-[var(--sh-ink-muted)]">
        <span className="font-medium text-[var(--sh-ink-default)]">{detail}</span>
      </p>
      <Link
        className="inline-flex min-h-8 items-center gap-1 rounded-[var(--sh-radius-sm)] px-2 font-semibold text-[var(--sh-brand-700)] hover:bg-[var(--sh-surface-elevated)]"
        to={to}
      >
        {label}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}
