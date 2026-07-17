import { ArrowRight, BookOpenCheck, Waves } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/shared/ui/Button";

export function LoginPage() {
  const navigate = useNavigate();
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
            void navigate("/app");
          }}
        >
          <span className="grid size-11 place-items-center rounded-[var(--sh-radius-sm)] bg-[var(--sh-brand-50)] text-[var(--sh-brand-600)]">
            <BookOpenCheck aria-hidden="true" className="size-5" />
          </span>
          <h2 className="mt-6 text-2xl font-bold text-[var(--sh-ink-strong)]">登录山海教育</h2>
          <p className="mt-2 text-sm text-[var(--sh-ink-muted)]">继续你的课堂作品</p>
          <label className="mt-7 block">
            <span className="text-sm font-semibold">账号</span>
            <input
              className="mt-2 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] px-3 outline-none focus:border-[var(--sh-brand-500)]"
              defaultValue="lin.teacher@example.edu"
              type="email"
            />
          </label>
          <label className="mt-4 block">
            <span className="text-sm font-semibold">密码</span>
            <input
              className="mt-2 min-h-11 w-full rounded-[var(--sh-radius-sm)] border border-[var(--sh-line-default)] px-3 outline-none focus:border-[var(--sh-brand-500)]"
              defaultValue="teacher-demo"
              type="password"
            />
          </label>
          <Button className="mt-6 w-full" size="lg" type="submit">
            登录
            <ArrowRight aria-hidden="true" />
          </Button>
          <button
            className="mt-4 w-full text-center text-sm font-semibold text-[var(--sh-brand-600)]"
            type="button"
          >
            忘记密码
          </button>
        </form>
      </main>
    </div>
  );
}
