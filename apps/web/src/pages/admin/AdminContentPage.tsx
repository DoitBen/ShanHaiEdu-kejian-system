import * as Tabs from "@radix-ui/react-tabs";
import { Check, FileUp, FlaskConical, Plus, UploadCloud } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";
import { StatusBadge } from "@/shared/ui/StatusBadge";

const packages = [
  {
    title: "小学数学默认教案",
    kind: "内容结构",
    version: "12 个顶级章节",
    usage: "18 个项目",
    status: "approved" as const,
  },
  {
    title: "三类九套课堂导入",
    kind: "创意与锚定规则",
    version: "9 套方案",
    usage: "12 个项目",
    status: "approved" as const,
  },
  {
    title: "白底图片化 PPT 手册",
    kind: "PPT 工作手册",
    version: "7 条强制规则",
    usage: "9 个项目",
    status: "approved" as const,
  },
  {
    title: "课堂导入视频规则",
    kind: "视频生产规则",
    version: "10 个阶段",
    usage: "6 个项目",
    status: "draft" as const,
  },
];

export function AdminContentPage() {
  const [importOpen, setImportOpen] = useState(false);
  const [stage, setStage] = useState<"upload" | "check" | "preview" | "trial" | "published">(
    "upload",
  );
  const next = () =>
    setStage(
      stage === "upload"
        ? "check"
        : stage === "check"
          ? "preview"
          : stage === "preview"
            ? "trial"
            : "published",
    );
  return (
    <div className="p-5 md:p-8">
      <FocusPageHeader
        action={
          <Button onClick={() => setImportOpen(true)}>
            <Plus aria-hidden="true" />
            导入内容包
          </Button>
        }
        description="管理教案结构、生成指令、课堂导入、PPT、视频和质量检查规则。已发布版本不可原地覆盖。"
        title="内容中心"
      />
      {importOpen ? (
        <section className="mt-6 rounded-[var(--sh-radius-md)] border border-[var(--sh-brand-100)] bg-white p-6 shadow-[var(--sh-shadow-card)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--sh-brand-600)]">标准导入流程</p>
              <h2 className="mt-1 text-lg font-bold text-[var(--sh-ink-strong)]">
                导入新的教案内容结构
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-[var(--sh-ink-muted)]">
              上传 <span>→</span> 系统检查 <span>→</span> 预览变化 <span>→</span> 试运行{" "}
              <span>→</span> 发布
            </div>
          </div>
          {stage === "upload" ? (
            <label className="mt-6 flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-[var(--sh-radius-sm)] border border-dashed border-[var(--sh-line-strong)] bg-[var(--sh-surface-soft)]">
              <UploadCloud aria-hidden="true" className="size-8 text-[var(--sh-brand-600)]" />
              <span className="mt-3 text-sm font-semibold">选择内容包文件</span>
              <span className="mt-1 text-xs text-[var(--sh-ink-muted)]">
                将检查结构、规则、测试案例和版本信息
              </span>
              <input className="sr-only" type="file" />
            </label>
          ) : (
            <div className="mt-6 rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-soft)] p-5">
              <p className="flex items-center gap-2 font-semibold text-[var(--sh-ink-strong)]">
                {stage === "check" ? (
                  <FileUp aria-hidden="true" className="size-5 text-[var(--sh-brand-600)]" />
                ) : stage === "trial" ? (
                  <FlaskConical aria-hidden="true" className="size-5 text-[var(--sh-warning)]" />
                ) : (
                  <Check aria-hidden="true" className="size-5 text-[var(--sh-success)]" />
                )}
                {stage === "check"
                  ? "结构与依赖检查通过"
                  : stage === "preview"
                    ? "将新增 2 个章节、调整 1 条必填规则"
                    : stage === "trial"
                      ? "黄金项目试运行通过"
                      : "新版本已发布"}
              </p>
              <p className="mt-2 text-sm text-[var(--sh-ink-muted)]">
                已有项目继续使用原版本，新项目可以选择本次发布版本。
              </p>
            </div>
          )}
          <div className="mt-5 flex justify-end gap-2">
            <Button onClick={() => setImportOpen(false)} variant="quiet">
              取消
            </Button>
            <Button disabled={stage === "published"} onClick={next}>
              {stage === "trial" ? "发布新版本" : stage === "published" ? "已发布" : "继续"}
            </Button>
          </div>
        </section>
      ) : null}
      <Tabs.Root className="mt-7" defaultValue="all">
        <Tabs.List className="flex gap-1 border-b border-[var(--sh-line-subtle)]">
          <Tabs.Trigger
            className="border-b-2 border-transparent px-4 py-3 text-sm data-[state=active]:border-[var(--sh-brand-500)] data-[state=active]:font-semibold"
            value="all"
          >
            全部内容
          </Tabs.Trigger>
          <Tabs.Trigger
            className="border-b-2 border-transparent px-4 py-3 text-sm data-[state=active]:border-[var(--sh-brand-500)] data-[state=active]:font-semibold"
            value="structure"
          >
            内容结构
          </Tabs.Trigger>
          <Tabs.Trigger
            className="border-b-2 border-transparent px-4 py-3 text-sm data-[state=active]:border-[var(--sh-brand-500)] data-[state=active]:font-semibold"
            value="rules"
          >
            规则与指令
          </Tabs.Trigger>
        </Tabs.List>
      </Tabs.Root>
      <div className="mt-5 overflow-x-auto rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead className="bg-[var(--sh-surface-soft)] text-xs text-[var(--sh-ink-muted)]">
            <tr>
              <th className="px-5 py-3 font-semibold">名称</th>
              <th className="px-5 py-3 font-semibold">类型</th>
              <th className="px-5 py-3 font-semibold">当前内容</th>
              <th className="px-5 py-3 font-semibold">使用情况</th>
              <th className="px-5 py-3 font-semibold">状态</th>
              <th className="px-5 py-3 font-semibold">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--sh-line-subtle)]">
            {packages.map((item) => (
              <tr key={item.title}>
                <td className="px-5 py-4 font-semibold text-[var(--sh-ink-strong)]">
                  {item.title}
                </td>
                <td className="px-5 py-4 text-[var(--sh-ink-muted)]">{item.kind}</td>
                <td className="px-5 py-4">{item.version}</td>
                <td className="px-5 py-4">{item.usage}</td>
                <td className="px-5 py-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="px-5 py-4">
                  <button className="font-semibold text-[var(--sh-brand-600)]" type="button">
                    查看详情
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
