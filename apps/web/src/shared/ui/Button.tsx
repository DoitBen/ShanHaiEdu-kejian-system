import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";

export const buttonVariants = cva(
  "inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-[var(--sh-radius-sm)] px-4 text-sm font-semibold transition-[color,background-color,border-color,transform] duration-[var(--sh-duration-fast)] disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-4",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--sh-brand-500)] text-white hover:bg-[var(--sh-brand-600)] active:translate-y-px",
        secondary:
          "border border-[var(--sh-line-default)] bg-[var(--sh-surface-base)] text-[var(--sh-ink-strong)] hover:border-[var(--sh-brand-300)] hover:bg-[var(--sh-brand-50)]",
        quiet:
          "bg-transparent text-[var(--sh-ink-default)] hover:bg-[var(--sh-surface-soft)] hover:text-[var(--sh-ink-strong)]",
        danger:
          "bg-[var(--sh-danger)] text-white hover:bg-[var(--sh-danger-strong)] active:translate-y-px",
      },
      size: {
        sm: "min-h-9 px-3 text-sm",
        md: "min-h-10 px-4",
        lg: "min-h-12 px-5 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ asChild = false, className, size, variant, type = "button", ...props }, ref) => {
    const Component = asChild ? Slot : "button";
    return (
      <Component
        className={cn(buttonVariants({ size, variant }), className)}
        ref={ref}
        type={asChild ? undefined : type}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
