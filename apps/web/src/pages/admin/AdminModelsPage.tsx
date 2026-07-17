import { CheckCircle2, KeyRound, PlugZap, Plus, Server } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";

const services = [
  {
    capability: "文本生成",
    primary: "主文本模型",
    fallback: "备用文本模型",
    status: "正常",
    latency: "2.4 秒",
  },
  {
    capability: "教学图片",
    primary: "高质量图片模型",
    fallback: "快速图片模型",
    status: "正常",
    latency: "18 秒",
  },
  {
    capability: "课堂视频",
    primary: "10/15 秒视频模型",
    fallback: "备用视频模型",
    status: "需关注",
    latency: "4.8 分钟",
  },
  {
    capability: "语音合成",
    primary: "普通话教师声音",
    fallback: "通用声音",
    status: "正常",
    latency: "3.1 秒",
  },
];

export function AdminModelsPage() {
  const [tested, setTested] = useState(false);
  return (
    <div className="p-5 md:p-8">
      <FocusPageHeader
        action={
          <Button>
            <Plus aria-hidden="true" />
            添加模型服务
          </Button>
        }
        description="业务节点引用逻辑能力；管理员配置主模型、备用模型、并发、超时和费用。测试请求不会进入教师项目。"
        title="模型服务"
      />
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-5">
          <Server aria-hidden="true" className="size-5 text-[var(--sh-brand-600)]" />
          <p className="mt-3 text-2xl font-bold text-[var(--sh-ink-strong)]">4</p>
          <p className="text-sm text-[var(--sh-ink-muted)]">已配置逻辑能力</p>
        </div>
        <div className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-5">
          <PlugZap aria-hidden="true" className="size-5 text-[var(--sh-success)]" />
          <p className="mt-3 text-2xl font-bold text-[var(--sh-ink-strong)]">7 / 8</p>
          <p className="text-sm text-[var(--sh-ink-muted)]">连接正常</p>
        </div>
        <div className="rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-5">
          <KeyRound aria-hidden="true" className="size-5 text-[var(--sh-warning)]" />
          <p className="mt-3 text-2xl font-bold text-[var(--sh-ink-strong)]">8</p>
          <p className="text-sm text-[var(--sh-ink-muted)]">密钥已配置，仅显示状态</p>
        </div>
      </div>
      <div className="mt-6 overflow-x-auto rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-[var(--sh-surface-soft)] text-xs text-[var(--sh-ink-muted)]">
            <tr>
              <th className="px-5 py-3">逻辑能力</th>
              <th className="px-5 py-3">主模型</th>
              <th className="px-5 py-3">备用模型</th>
              <th className="px-5 py-3">连接</th>
              <th className="px-5 py-3">近期响应</th>
              <th className="px-5 py-3">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--sh-line-subtle)]">
            {services.map((service) => (
              <tr key={service.capability}>
                <td className="px-5 py-4 font-semibold text-[var(--sh-ink-strong)]">
                  {service.capability}
                </td>
                <td className="px-5 py-4">{service.primary}</td>
                <td className="px-5 py-4 text-[var(--sh-ink-muted)]">{service.fallback}</td>
                <td
                  className={`px-5 py-4 font-semibold ${service.status === "正常" ? "text-[var(--sh-success)]" : "text-[var(--sh-warning)]"}`}
                >
                  {service.status}
                </td>
                <td className="px-5 py-4">{service.latency}</td>
                <td className="px-5 py-4">
                  <button className="font-semibold text-[var(--sh-brand-600)]" type="button">
                    配置
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white p-5">
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold text-[var(--sh-ink-strong)]">连接测试</h2>
          <p className="mt-1 text-sm text-[var(--sh-ink-muted)]">
            使用脱敏样例检查服务可用性、响应格式和超时。
          </p>
        </div>
        {tested ? (
          <span className="flex items-center gap-2 text-sm font-semibold text-[var(--sh-success)]">
            <CheckCircle2 aria-hidden="true" className="size-4" />
            测试通过
          </span>
        ) : null}
        <Button onClick={() => setTested(true)} variant="secondary">
          运行连接测试
        </Button>
      </div>
    </div>
  );
}
