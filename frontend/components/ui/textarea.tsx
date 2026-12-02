import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "min-h-28 w-full rounded-[24px] border-2 border-black bg-white px-5 py-4 text-base font-medium placeholder:text-black/40 focus-visible:bg-gold/20 disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };