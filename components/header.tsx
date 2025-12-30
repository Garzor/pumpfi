import { Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-white/6 bg-[#0B0D10] px-6 py-5">
      <a href="/" className="flex items-center gap-2">
        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full">
          <Image
            src="/SENDLYpfp.png"
            alt="Sendly"
            width={48}
            height={48}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex items-baseline gap-0.5">
          <span className="text-xl font-semibold text-[#22C55E]">Sendly</span>
        </div>
      </a>

      <nav className="flex items-center gap-1 rounded-full border border-white/6 bg-[#14171C] px-2 py-1.5 backdrop-blur-sm">
        <a href="/dashboard" className="px-4 py-1.5 text-sm text-[#A0A7B4] transition-colors hover:text-[#F5F7FA]">
          Dashboard
        </a>
        <a href="/docs" className="px-4 py-1.5 text-sm text-[#A0A7B4] transition-colors hover:text-[#F5F7FA]">
          Docs
        </a>
      </nav>

      <Button asChild className="rounded-full bg-[#22C55E] px-6 text-white shadow-lg transition-all hover:bg-[#16A34A] hover:shadow-[0_0_20px_rgba(34,197,94,0.35)]">
        <a href="/launch">
          <Rocket className="mr-2 h-4 w-4" />
          Launch Token
        </a>
      </Button>
    </header>
  )
}
