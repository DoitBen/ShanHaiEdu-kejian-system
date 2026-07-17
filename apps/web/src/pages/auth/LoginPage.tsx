import { ArrowRight, BookOpenCheck, Waves } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/shared/ui/Button";
import {
  getMockLoginDefaults,
  mockAuthEnabled,
  MockAuthError,
  MockAuthUnavailableError,
  signIn,
} from "@/shared/auth/mockAuth";

const loginDefaults = getMockLoginDefaults();

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  return (
    <div className="grid min-h-screen bg-[var(--sh-surface-canvas)] lg:grid-cols-[1.05fr_0.95fr]">
      <section className="hidden items-center justify-center overflow-hidden bg-[var(--sh-surface-inverse)] p-12 text-white lg:flex">
        <div className="max-w-xl">
          <span className="grid size-12 place-items-center rounded-[var(--sh-radius-sm)] bg-white/10">
            <Waves aria-hidden="true" className="size-6" />
          </span>
          <h1 className="mt-8 text-[42px] font-bold leading-tight">把教材变成完整的课堂作品</h1>
          <p className="mt-5 max-w-lg leading-7 text-white/70">
            在同一处完成课时、教案、PPT、课堂导入视频与最终交付。
          </p>
          <div className="mt-10 aspect-video rounded-[var(--sh-radius-md)] bg-white/10 p-7">
            <div className="h-full rounded-[var(--sh-radius-sm)] bg-white p-7 text-[var(--sh-ink-strong)]">
              <p className="text-sm font-semibold text-[var(--sh-brand-600)]">百分数表示什么？</p>
              <div className="mt-6 flex items-center gap-8">
                <div className="grid flex-1 grid-cols-10 gap-1">
                  {Array.from({ length: 50 }, (_, index) => (
                    <span
                      className={`aspect-square ${index < 19 ? "bg-[var(--sh-warning)]" : "bg-[var(--sh-brand-50)]"}`}
                      key={index}
                    />
                  ))}
                </div>
                <strong className="text-4xl">38%</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
      <main className="flex items-center justify-center p-6">
        <form
          className="w-full max-w-md rounded-[var(--sh-radius-md)] bg-white p-7 shadow-[var(--sh-shadow-card)]"
          onSubmit={(event) => {
            event.preventDefault();
            if (!mockAuthEnabled) {
              setError("真实登录服务尚未接入，当前模式无法登录。");
              return;
            }
            const form = new FormData(event.currentTarget);
            const readText = (value: FormDataEntryValue | null) =>
              typeof value === "string" ? value : "";
            try {
              const session = signIn({
                email: readText(form.get("email")),
                password: readText(form.get("password")),
              });
              const requested = (location.state as { from?: { pathname?: string } } | null)?.from
                ?.pathname;
              const target =
                requested?.startsWith("/admin") && session.user.role !== "admin"
                  ? "/app"
                  : (requested ?? (session.user.role === "admin" ? "/admin" : "/app"));
              void navigate(target, { replace: true });
            } catch (reason) {
              setNotice("");
              setError(
                reason instanceof MockAuthError || reason instanceof MockAuthUnavailableError
                  ? reason.message
                  : "暂时无法登录，请重试",
              );
            }
          }}
        >
          <span className="grid size-11 place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
            <BookOpenCheck aria-hidden="true" className="size-5" />
          </span>
          <h2 className="mt-6 text-2xl font-bold text-[var(--sh-ink-strong)]">登录山海教育</h2>
          <p className="mt-2 text-sm text-[var(--sh-ink-muted)]">
            {mockAuthEnabled ? "继续你的课堂作品" : "当前构建尚未接入真实登录服务"}
          </p>
          {!mockAuthEnabled ? (
            <p
              className="mt-5 rounded-[var(--sh-radius-sm)] bg-[var(--sh-warning-soft)] p-4 text-sm leading-6 text-[var(--sh-ink-default)]"
              role="status"
            >
              为避免误用演示会话，登录已安全停用。请先完成服务端会话接入。
            </p>
          ) : null}
          <label className="mt-7 block">
            <span className="text-sm font-semibold">账号</span>
            <input
              className="mt-2 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] px-3 outline-none focus:border-[var(--sh-brand-500)]"
              defaultValue={loginDefaults.email}
              disabled={!mockAuthEnabled}
              name="email"
              type="email"
            />
          </label>
          <label className="mt-4 block">
            <span className="text-sm font-semibold">密码</span>
            <input
              className="mt-2 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] px-3 outline-none focus:border-[var(--sh-brand-500)]"
              defaultValue={loginDefaults.password}
              disabled={!mockAuthEnabled}
              name="password"
              type="password"
            />
          </label>
          {error ? (
            <p
              className="mt-4 rounded-[var(--sh-radius-sm)] bg-[var(--sh-danger-soft)] p-3 text-sm text-[var(--sh-danger)]"
              role="alert"
            >
              {error}
            </p>
          ) : null}
          {notice ? (
            <p
              className="mt-4 rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] p-3 text-sm text-[var(--sh-brand-700)]"
              role="status"
            >
              {notice}
            </p>
          ) : null}
          <Button className="mt-6 w-full" disabled={!mockAuthEnabled} size="lg" type="submit">
            {mockAuthEnabled ? "登录" : "登录暂不可用"}
            <ArrowRight aria-hidden="true" />
          </Button>
          <button
            className="mt-4 w-full text-center text-sm font-semibold text-[var(--sh-brand-600)]"
            onClick={() => {
              setError("");
              setNotice("请联系学校管理员重置密码。");
            }}
            type="button"
          >
            忘记密码
          </button>
        </form>
      </main>
    </div>
  );
}
