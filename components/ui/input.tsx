import * as React from "react"

import { cn } from "@/lib/utils"

const Input = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<"input">
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-lg border border-white/6 bg-[#14171C] px-3 py-2 text-sm text-[#F5F7FA] ring-offset-[#0B0D10] file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[#7B8290] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]/35 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D10] focus-visible:border-[#22C55E] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = "Input"

export { Input }

