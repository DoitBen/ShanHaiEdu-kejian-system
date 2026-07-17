import { Plus, Search, ShieldCheck, UserRound } from "lucide-react";
import { useMemo, useState } from "react";
import { getMockDraft, saveMockDraft } from "@/shared/api/mocks/runtime";
import { Button } from "@/shared/ui/Button";
import { FocusPageHeader } from "@/shared/ui/FocusPageHeader";

const USERS_DRAFT_KEY = "admin.users";

type UserRecord = {
  name: string;
  account: string;
  role: string;
  scope: string;
  status: string;
};

const defaultUsers: UserRecord[] = [
  {
    name: "林若晴",
    account: "lin.ruoqing@example.edu",
    role: "教师",
    scope: "小学数学组",
    status: "正常",
  },
  {
    name: "周晓舟",
    account: "zhou.xiaozhou@example.edu",
    role: "内容管理员",
    scope: "内容中心",
    status: "正常",
  },
  {
    name: "陈明远",
    account: "chen.mingyuan@example.edu",
    role: "模型管理员",
    scope: "模型服务",
    status: "正常",
  },
  {
    name: "王思文",
    account: "wang.siwen@example.edu",
    role: "教师",
    scope: "小学数学组",
    status: "已停用",
  },
];

function readUsers() {
  return getMockDraft<UserRecord[]>(USERS_DRAFT_KEY)?.value ?? defaultUsers;
}

export function AdminUsersPage() {
  const [users, setUsers] = useState(readUsers);
  const [query, setQuery] = useState("");
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);
  const [permission, setPermission] = useState({ role: "教师", scope: "小学数学组" });
  const [message, setMessage] = useState("");
  const visibleUsers = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return keyword
      ? users.filter(
          (user) =>
            user.name.toLowerCase().includes(keyword) ||
            user.account.toLowerCase().includes(keyword),
        )
      : users;
  }, [query, users]);
  const selectedUser = users.find((user) => user.account === selectedAccount);
  const saveUsers = (next: UserRecord[]) => {
    saveMockDraft(USERS_DRAFT_KEY, next);
    setUsers(next);
  };
  const addMember = () => {
    const number = users.length + 1;
    const member: UserRecord = {
      name: `新成员 ${String(number)}`,
      account: `member${String(number)}@example.edu`,
      role: "教师",
      scope: "小学数学组",
      status: "正常",
    };
    saveUsers([...users, member]);
    setQuery("");
    setSelectedAccount(member.account);
    setPermission({ role: member.role, scope: member.scope });
    setMessage(`${member.name}已加入`);
  };
  const openPermission = (user: UserRecord) => {
    setSelectedAccount(user.account);
    setPermission({ role: user.role, scope: user.scope });
    setMessage(`正在编辑${user.name}的权限`);
  };
  return (
    <div className="p-5 md:p-8">
      <FocusPageHeader
        action={
          <Button onClick={addMember}>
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
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索姓名或账号"
          value={query}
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
            {visibleUsers.map((user) => (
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
                  <button
                    aria-label={`编辑${user.name}的权限`}
                    className="font-semibold text-[var(--sh-brand-600)]"
                    onClick={() => openPermission(user)}
                    type="button"
                  >
                    编辑权限
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {visibleUsers.length === 0 ? (
        <p className="mt-5 rounded-[var(--sh-radius-sm)] bg-[var(--sh-surface-soft)] p-4 text-sm text-[var(--sh-ink-muted)]">
          没有找到匹配成员。
        </p>
      ) : null}
      {selectedUser ? (
        <section className="mt-5 rounded-[var(--sh-radius-md)] border border-[var(--sh-brand-100)] bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[var(--sh-brand-600)]">
                {selectedUser.name}
              </p>
              <h2 className="mt-1 text-lg font-bold text-[var(--sh-ink-strong)]">编辑成员权限</h2>
            </div>
            <Button onClick={() => setSelectedAccount(null)} size="sm" variant="quiet">
              关闭
            </Button>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              角色
              <select
                aria-label="角色"
                className="mt-2 min-h-10 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3 font-normal"
                onChange={(event) => setPermission({ ...permission, role: event.target.value })}
                value={permission.role}
              >
                <option>教师</option>
                <option>内容管理员</option>
                <option>模型管理员</option>
              </select>
            </label>
            <label className="text-sm font-semibold">
              权限范围
              <select
                aria-label="权限范围"
                className="mt-2 min-h-10 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] bg-white px-3 font-normal"
                onChange={(event) => setPermission({ ...permission, scope: event.target.value })}
                value={permission.scope}
              >
                <option>小学数学组</option>
                <option>内容中心</option>
                <option>模型服务</option>
                <option>全部项目</option>
              </select>
            </label>
          </div>
          <Button
            className="mt-4"
            onClick={() => {
              const next = users.map((user) =>
                user.account === selectedUser.account ? { ...user, ...permission } : user,
              );
              saveUsers(next);
              setMessage(`${selectedUser.name}的权限已保存`);
            }}
            size="sm"
          >
            保存权限
          </Button>
        </section>
      ) : null}
      {message ? (
        <p aria-live="polite" className="mt-3 text-sm font-semibold text-[var(--sh-brand-700)]">
          {message}
        </p>
      ) : null}
    </div>
  );
}
