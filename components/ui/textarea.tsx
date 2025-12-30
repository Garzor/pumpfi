import * as React from "react"

import { cn } from "@/lib/utils"

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[100px] w-full rounded-lg border border-white/6 bg-[#14171C] px-3 py-2 text-sm text-[#F5F7FA] ring-offset-[#0B0D10] placeholder:text-[#7B8290] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]/35 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D10] focus-visible:border-[#22C55E] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = "Textarea"

export { Textarea }

