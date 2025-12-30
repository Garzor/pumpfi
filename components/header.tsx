import { Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-5">
      <a href="/" className="flex items-center gap-2">
        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full">
          <Image
            src="/pumpfi.png"
            alt="PumpFi"
            width={48}
            height={48}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex items-baseline gap-0.5">
          <span className="text-xl font-semibold text-[#EF4444]">PumpFi</span>
        </div>
      </a>

      <nav className="flex items-center gap-1 rounded-full border border-gray-200 bg-white px-2 py-1.5 backdrop-blur-sm">
        <a href="/dashboard" className="px-4 py-1.5 text-sm text-gray-600 transition-colors hover:text-[#1A1A1A]">
          Dashboard
        </a>
        <a href="/docs" className="px-4 py-1.5 text-sm text-gray-600 transition-colors hover:text-[#1A1A1A]">
          Docs
        </a>
      </nav>

      <Button asChild className="rounded-full bg-[#EF4444] px-6 text-white shadow-lg transition-all hover:bg-[#DC2626] hover:shadow-[0_0_20px_rgba(239,68,68,0.35)]">
        <a href="/launch">
          <Rocket className="mr-2 h-4 w-4" />
          Launch Token
        </a>
      </Button>
    </header>
  )
}
