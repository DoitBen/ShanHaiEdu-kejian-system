import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";

export const buttonVariants = cva(
  "inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-[var(--sh-radius-md)] px-4 text-sm font-medium transition-[color,background-color,border-color,box-shadow,transform] duration-[var(--sh-duration-fast)] disabled:pointer-events-none disabled:opacity-45 [&_svg]:size-4",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--sh-brand-700)] bg-[image:var(--sh-action-gradient)] text-white shadow-[0_4px_12px_rgb(166_139_110_/_25%)] hover:-translate-y-0.5 hover:bg-[image:var(--sh-action-gradient-hover)] hover:shadow-[0_6px_16px_rgb(166_139_110_/_30%)] active:translate-y-px active:shadow-[0_2px_6px_rgb(166_139_110_/_20%)]",
        secondary:
          "border border-[var(--sh-line-default)] bg-[var(--sh-surface-canvas)] text-[var(--sh-brand-600)] hover:border-[var(--sh-brand-300)] hover:bg-[var(--sh-surface-soft)] hover:shadow-[var(--sh-shadow-card)]",
        quiet:
          "bg-transparent text-[var(--sh-brand-600)] hover:bg-[var(--sh-surface-soft)] hover:text-[var(--sh-brand-700)]",
        danger:
          "bg-[var(--sh-danger)] text-white shadow-[0_4px_12px_rgb(169_104_104_/_20%)] hover:bg-[var(--sh-danger-strong)] active:translate-y-px",
      },
      size: {
        sm: "min-h-9 px-3 text-sm",
        md: "min-h-10 px-4",
        lg: "min-h-12 px-5 text-[15px]",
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
