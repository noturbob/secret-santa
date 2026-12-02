import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full rounded-full border-2 border-black bg-white px-5 text-base font-medium placeholder:text-black/40 focus-visible:bg-gold/20 disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };