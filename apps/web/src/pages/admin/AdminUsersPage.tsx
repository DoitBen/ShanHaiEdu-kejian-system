import { Plus, Search, ShieldCheck, UserRound } from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";

const users = [
  {
    name: "林若晴",
    account: "lin.teacher@example.edu",
    role: "教师",
    scope: "小学数学组",
    status: "正常",
  },
  {
    name: "周晓舟",
    account: "zhou.content@example.edu",
    role: "内容管理员",
    scope: "内容中心",
    status: "正常",
  },
  {
    name: "陈明远",
    account: "chen.model@example.edu",
    role: "模型管理员",
    scope: "模型服务",
    status: "正常",
  },
  {
    name: "王思文",
    account: "wang.teacher@example.edu",
    role: "教师",
    scope: "小学数学组",
    status: "已停用",
  },
];

export function AdminUsersPage() {
  return (
    <div className="p-5 md:p-8">
      <FocusPageHeader
        action={
          <Button>
            <Plus aria-hidden="true" />
            添加成员
          </Button>
        }
        description="按角色和资源范围授予权限；普通教师不会看到无权限的管理入口。"
        title="用户权限"
      />
      <div className="mt-7 flex max-w-md items-center gap-2 rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3">
        <Search aria-hidden="true" className="size-4 text-[var(--sh-ink-faint)]" />
        <input
          aria-label="搜索成员"
          className="min-h-11 min-w-0 flex-1 outline-none"
          placeholder="搜索姓名或账号"
        />
      </div>
      <div className="mt-5 overflow-x-auto rounded-[var(--sh-radius-md)] border border-[var(--sh-line-subtle)] bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-[var(--sh-surface-soft)] text-xs text-[var(--sh-ink-muted)]">
            <tr>
              <th className="px-5 py-3">成员</th>
              <th className="px-5 py-3">角色</th>
              <th className="px-5 py-3">权限范围</th>
              <th className="px-5 py-3">状态</th>
              <th className="px-5 py-3">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--sh-line-subtle)]">
            {users.map((user) => (
              <tr key={user.account}>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-full bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
                      <UserRound aria-hidden="true" className="size-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-[var(--sh-ink-strong)]">{user.name}</p>
                      <p className="text-xs text-[var(--sh-ink-muted)]">{user.account}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck aria-hidden="true" className="size-4 text-[var(--sh-brand-600)]" />
                    {user.role}
                  </span>
                </td>
                <td className="px-5 py-4 text-[var(--sh-ink-muted)]">{user.scope}</td>
                <td
                  className={`px-5 py-4 font-semibold ${user.status === "正常" ? "text-[var(--sh-success)]" : "text-[var(--sh-ink-faint)]"}`}
                >
                  {user.status}
                </td>
                <td className="px-5 py-4">
                  <button className="font-semibold text-[var(--sh-brand-600)]" type="button">
                    编辑权限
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
