// Adaptado do Button de shadcn/ui (new-york).
import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants = cva(
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-3 text-center font-bold disabled:cursor-not-allowed disabled:opacity-60 motion-safe:transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-action-hover",
        outline: "border border-ring text-primary hover:bg-muted",
      },
    },
    defaultVariants: { variant: "default" },
  },
);
type Props = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };
export function Button({
  asChild = false,
  variant,
  className,
  type,
  ...props
}: Props) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      {...(!asChild && { type: type ?? "button" })}
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
}
