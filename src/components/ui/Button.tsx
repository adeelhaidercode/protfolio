import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "group/btn relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full font-semibold whitespace-nowrap",
    "transition-[box-shadow,background-color,color,border-color] duration-200 disabled:pointer-events-none disabled:opacity-60",
    size === "sm" && "h-9 px-4 text-sm",
    size === "md" && "h-11 px-5 text-[0.95rem]",
    size === "lg" && "h-13 px-7 text-base",
    variant === "primary" &&
      "bg-primary text-on-primary hover:shadow-glow before:absolute before:inset-0 before:bg-gradient-brand before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100 [&>*]:relative",
    variant === "secondary" && "border border-border bg-surface text-text hover:border-primary hover:shadow-glow",
    variant === "ghost" && "text-text hover:bg-surface-2",
    className,
  );
}

type CommonProps = {
  variant?: Variant;
  size?: Size;
  magnetic?: boolean;
};

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & CommonProps;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", magnetic, className, children, type = "button", ...rest },
  ref,
) {
  const btn = (
    <button ref={ref} type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
  return magnetic ? <Magnetic>{btn}</Magnetic> : btn;
});

export type ButtonLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & CommonProps;

export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(function ButtonLink(
  { variant = "primary", size = "md", magnetic, className, children, ...rest },
  ref,
) {
  const link = (
    <a ref={ref} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </a>
  );
  return magnetic ? <Magnetic>{link}</Magnetic> : link;
});
