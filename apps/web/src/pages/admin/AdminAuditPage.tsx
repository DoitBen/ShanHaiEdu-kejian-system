import { CalendarDays, Download, Search } from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";

const records = [
  {
    action: "批准教案",
    object: "认识百分数 · 第 1 课时",
    user: "林若晴",
    time: "今天 11:24",
    result: "成功",
  },
  {
    action: "修改完整生成指令",
    object: "PPT 第 3 页主视觉",
    user: "林若晴",
    time: "今天 11:02",
    result: "成功",
  },
  {
    action: "跨项目保存作品",
    object: "果汁标签插图",
    user: "林若晴",
    time: "今天 10:46",
    result: "成功",
  },
  {
    action: "发布内容包",
    object: "小学数学默认教案",
    user: "周晓舟",
    time: "昨天 16:18",
    result: "成功",
  },
  {
    action: "切换模型规则",
    object: "课堂视频能力",
    user: "陈明远",
    time: "昨天 15:51",
    result: "成功",
  },
  {
    action: "下载项目交付",
    object: "圆的认识 · 完整交付包",
    user: "林若晴",
    time: "7 月 15 日 14:03",
    result: "成功",
  },
];

export function AdminAuditPage() {
  return (
    <div className="p-5 md:p-8">
      <FocusPageHeader
        action={
          <Button variant="secondary">
            <Download aria-hidden="true" />
            导出记录
          </Button>
        }
        description="记录内容发布、规则修改、批准驳回、跨项目保存、资产替换和下载。"
        title="审计记录"
      />
      <div className="mt-7 flex flex-wrap gap-3">
        <label className="flex min-w-64 flex-1 items-center gap-2 rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3">
          <Search aria-hidden="true" className="size-4 text-[var(--sh-ink-faint)]" />
          <input
            aria-label="搜索审计记录"
            className="min-h-11 min-w-0 flex-1 outline-none"
            placeholder="搜索操作、对象或成员"
          />
        </label>
        <button className="inline-flex min-h-11 items-center gap-2 rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-4 text-sm">
          <CalendarDays aria-hidden="true" className="size-4" />
          最近 30 天
        </button>
        <select
          aria-label="操作类型"
          className="min-h-11 rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-4 text-sm"
        >
          <option>全部操作</option>
          <option>内容发布</option>
          <option>批准与驳回</option>
          <option>作品保存</option>
          <option>下载</option>
        </select>
      </div>
      <div className="mt-5 overflow-x-auto rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-[var(--sh-surface-soft)] text-xs text-[var(--sh-ink-muted)]">
            <tr>
              <th className="px-5 py-3">操作</th>
              <th className="px-5 py-3">对象</th>
              <th className="px-5 py-3">成员</th>
              <th className="px-5 py-3">时间</th>
              <th className="px-5 py-3">结果</th>
              <th className="px-5 py-3">详情</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--sh-line-subtle)]">
            {records.map((record) => (
              <tr key={`${record.action}-${record.time}`}>
                <td className="px-5 py-4 font-semibold text-[var(--sh-ink-strong)]">
                  {record.action}
                </td>
                <td className="px-5 py-4">{record.object}</td>
                <td className="px-5 py-4 text-[var(--sh-ink-muted)]">{record.user}</td>
                <td className="px-5 py-4 text-[var(--sh-ink-muted)]">{record.time}</td>
                <td className="px-5 py-4 font-semibold text-[var(--sh-success)]">
                  {record.result}
                </td>
                <td className="px-5 py-4">
                  <button className="font-semibold text-[var(--sh-brand-600)]" type="button">
                    查看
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
