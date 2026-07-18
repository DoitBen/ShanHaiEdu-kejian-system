import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Check, Leaf, Moon, Sun } from "lucide-react";
import type { ComponentType } from "react";
import { setThemeMode, type ThemeMode, useThemeMode } from "@/shared/theme/theme";

type ThemeOption = {
  icon: ComponentType<{ "aria-hidden"?: boolean; className?: string }>;
  label: string;
  mode: ThemeMode;
};

const defaultThemeOption = {
  icon: Leaf,
  label: "护眼",
  mode: "eye-care",
} satisfies ThemeOption;

const themeOptions: ThemeOption[] = [
  defaultThemeOption,
  { icon: Sun, label: "白天", mode: "day" },
  { icon: Moon, label: "黑夜", mode: "night" },
];

export function ThemeSwitcher({ className = "" }: { className?: string }) {
  const current = useThemeMode();
  const currentOption =
    themeOptions.find((option) => option.mode === current) ?? defaultThemeOption;
  const CurrentIcon = currentOption.icon;

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          aria-label={`切换主题，当前${currentOption.label}模式`}
          className={`grid size-10 shrink-0 place-items-center rounded-[var(--sh-radius-sm)] text-[var(--sh-ink-muted)] transition-colors hover:bg-[var(--sh-surface-soft)] hover:text-[var(--sh-brand-700)] focus-visible:text-[var(--sh-brand-700)] ${className}`}
          title={`当前${currentOption.label}模式`}
          type="button"
        >
          <CurrentIcon aria-hidden={true} className="size-[18px]" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          aria-label="选择界面主题"
          className="z-[80] min-w-44 rounded-[var(--sh-radius-md)] border border-[var(--sh-line-default)] bg-[var(--sh-surface-elevated)] p-1.5 text-[var(--sh-ink-default)] shadow-[var(--sh-shadow-floating)]"
          sideOffset={8}
        >
          {themeOptions.map(({ icon: Icon, label, mode }) => (
            <DropdownMenu.Item
              className="flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--sh-radius-sm)] px-3 text-sm font-medium outline-none data-[highlighted]:bg-[var(--sh-surface-soft)] data-[highlighted]:text-[var(--sh-brand-700)]"
              key={mode}
              onSelect={() => setThemeMode(mode)}
            >
              <Icon aria-hidden={true} className="size-4" />
              <span className="flex-1">{label}模式</span>
              {current === mode ? (
                <Check aria-hidden={true} className="size-4 text-[var(--sh-brand-700)]" />
              ) : null}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
