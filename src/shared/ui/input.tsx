import * as React from "react";

import { cn } from "@/shared/lib";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-[#101828] placeholder:text-[#101828] selection:bg-primary selection:text-primary-foreground text-[#101828]",
        "h-9 w-full min-w-0 rounded-lg border border-[#D0D5DD] bg-white px-3 py-1 text-base outline-none transition-[color,box-shadow]",
        "shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]",
        "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
        "disabled:cursor-not-allowed",
        "md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
