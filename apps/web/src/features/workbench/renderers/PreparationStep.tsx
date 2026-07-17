import { ArrowRight, BookOpenCheck, ListOrdered } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { buttonVariants } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

export function PreparationStep({ type }: { type: "materials" | "lesson-division" }) {
  const { projectId = "" } = useParams();
  const isMaterials = type === "materials";
  const Icon = isMaterials ? BookOpenCheck : ListOrdered;
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
      <FocusPageHeader
        description={
          isMaterials
            ? "教材已经完成检查，当前课时引用第 82—84 页。"
            : "项目包含 2 个已批准课时，调整课时会影响后续新版本。"
        }
        eyebrow="课程准备"
        status={<StatusBadge status="approved" />}
        title={isMaterials ? "查看教材" : "安排课时"}
      />
      <div className="mt-8 rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-8 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
          <Icon aria-hidden="true" className="size-6" />
        </span>
        <h2 className="mt-5 text-lg font-semibold text-[var(--sh-ink-strong)]">
          {isMaterials ? "教材范围已固定" : "课时安排已批准"}
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[var(--sh-ink-muted)]">
          如需更改，请回到项目的教材与课时页面。批准新版本后，只会标记实际受影响的下游内容。
        </p>
        <Link
          className={`${buttonVariants({ variant: "secondary" })} mt-6`}
          to={`/app/projects/${projectId}/materials`}
        >
          打开教材与课时
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
