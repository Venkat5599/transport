import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 backdrop-blur-xl",
  {
    variants: {
      variant: {
        default: "border-white/20 bg-white/10 text-white hover:bg-white/20",
        secondary: "border-white/10 bg-white/5 text-white/80 hover:bg-white/10",
        destructive: "border-red-500/20 bg-red-500/20 text-red-100 hover:bg-red-500/30",
        outline: "text-white border-white/20",
        success: "border-green-500/20 bg-green-500/20 text-green-100 hover:bg-green-500/30",
        warning: "border-yellow-500/20 bg-yellow-500/20 text-yellow-100 hover:bg-yellow-500/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };