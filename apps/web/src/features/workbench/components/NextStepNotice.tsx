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
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--sh-radius-sm)] border border-[var(--sh-brand-100)] bg-[var(--sh-brand-50)] px-4 py-3 text-sm">
      <p className="text-[var(--sh-ink-muted)]">
        <span className="font-semibold text-[var(--sh-ink-strong)]">下一步：</span>
        {detail}
      </p>
      <Link
        className="inline-flex min-h-9 items-center gap-1.5 rounded-[var(--sh-radius-sm)] px-3 font-semibold text-[var(--sh-brand-700)] hover:bg-[var(--sh-surface-elevated)]"
        to={to}
      >
        {label}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}
