import { ArrowRight, Copy, Play, Shield, Zap, Lock, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <main className="relative flex flex-col items-center px-6 py-20">
      {/* Subtle radial gradient background */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 45%, rgba(34, 197, 94, 0.06) 0%, transparent 70%)',
        }}
      />
      {/* Subtle noise overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='4' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="relative z-10 mb-12 flex items-center gap-3 rounded-full border border-white/6 bg-[#14171C] px-5 py-3 shadow-sm backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-[#22C55E]" />
          <span className="font-medium text-[#22C55E]">$SENDLY</span>
        </div>
        <div className="h-4 w-px bg-white/6" />
        <div className="flex items-center gap-2 text-sm text-[#A0A7B4]">
          <span className="font-mono">CUXvpr...L2pump</span>
          <Copy className="h-3.5 w-3.5 text-[#7B8290]" />
        </div>
        <div className="h-4 w-px bg-white/6" />
        <a href="#" className="flex items-center gap-1 text-sm font-medium text-[#22C55E] hover:text-[#16A34A]">
          pump.fun
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <h1 className="relative z-10 mb-6 max-w-4xl text-center text-6xl font-bold leading-tight tracking-tight text-[#F5F7FA]">
        Launch & <span className="text-[#22C55E]">SENDLY</span>
        <br />
        Fee Control
        <br />
        Automatically
      </h1>

      <p className="relative z-10 mb-12 max-w-2xl text-balance text-center text-lg leading-relaxed text-[#A0A7B4]">
        Create real pump.fun tokens and send creator fees to any wallet.
      </p>

      <div className="relative z-10 mb-16 flex items-center gap-4">
        <Button
          size="lg"
          asChild
          className="rounded-full bg-[#22C55E] px-8 py-6 text-base font-medium text-white shadow-lg transition-all hover:bg-[#16A34A] hover:shadow-[0_0_20px_rgba(34,197,94,0.35)]"
        >
          <a href="/launch">
            <Rocket className="mr-2 h-5 w-5" />
            Launch Token
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </Button>
        <Button
          size="lg"
          variant="outline"
          asChild
          className="rounded-full border-white/6 bg-[#14171C] px-8 py-6 text-base font-medium text-[#F5F7FA] shadow-sm transition-all hover:bg-[#171B21] hover:-translate-y-0.5"
        >
          <a href="/dashboard">
            <Play className="mr-2 h-5 w-5" />
            View Dashboard
          </a>
        </Button>
      </div>

      <div className="relative z-10 flex items-center gap-8">
        <div className="flex items-center gap-2 text-sm text-[#A0A7B4]">
          <Shield className="h-4 w-4 text-[#22C55E]" />
          <span>AES-256 Encrypted</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-[#A0A7B4]">
          <Lock className="h-4 w-4 text-[#22C55E]" />
          <span>Non-Custodial</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-[#A0A7B4]">
          <Zap className="h-4 w-4 text-[#22C55E]" />
          <span>24/7 Automation</span>
        </div>
      </div>
    </main>
  )
}
