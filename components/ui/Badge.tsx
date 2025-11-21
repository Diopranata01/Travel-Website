import React from "react";
import { cn } from "../../lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "yellow" | "sky";
  className?: string;
}

export const Badge = ({ className, variant = "default", ...props }: BadgeProps) => {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "border-transparent bg-[#0A66FF] text-white hover:bg-[#0A66FF]/80": variant === "default",
          "border-transparent bg-gray-100 text-gray-900 hover:bg-gray-200": variant === "secondary",
          "text-gray-900": variant === "outline",
          "border-transparent bg-[#FACC15] text-black": variant === "yellow",
          "border-transparent bg-[#38BDF8] text-white": variant === "sky",
        },
        className
      )}
      {...props}
    />
  );
};