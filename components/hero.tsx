import { ArrowRight, Copy, Play, Shield, Zap, Lock, Rocket } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Hero() {
  return (
    <main className="relative flex flex-col items-center px-6 py-20">
      {/* Subtle radial gradient background */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 45%, rgba(239, 68, 68, 0.08) 0%, transparent 70%)',
        }}
      />
      {/* Subtle noise overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='4' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Decorative pill visuals - Primary (hero) pill */}
      <div 
        className="absolute top-0 right-0 pointer-events-none opacity-[0.14] hidden md:block"
        style={{
          width: '900px',
          height: '900px',
          transform: 'translate(30%, -20%) rotate(-18deg)',
          animation: 'float-pill-primary 50s ease-in-out infinite',
          zIndex: 1,
        }}
      >
        <Image
          src="/pumpfi.png"
          alt=""
          width={900}
          height={900}
          className="w-full h-full object-contain"
          priority={false}
        />
      </div>
      
      {/* Secondary pill */}
      <div 
        className="absolute bottom-0 left-0 pointer-events-none opacity-[0.07] hidden lg:block"
        style={{
          width: '650px',
          height: '650px',
          transform: 'translate(-25%, 25%) rotate(18deg)',
          animation: 'float-pill-secondary 70s ease-in-out infinite',
          zIndex: 1,
        }}
      >
        <Image
          src="/pumpfi.png"
          alt=""
          width={650}
          height={650}
          className="w-full h-full object-contain"
          priority={false}
        />
      </div>
      <div className="relative z-10 mb-12 flex items-center gap-3 rounded-full border border-red-200 bg-white px-5 py-3 shadow-sm backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-500" />
          <span className="font-medium text-[#EF4444]">$PUMPFI</span>
        </div>
        <div className="h-4 w-px bg-gray-300" />
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="font-mono">CUXvpr...L2pump</span>
          <Copy className="h-3.5 w-3.5 text-gray-500" />
        </div>
        <div className="h-4 w-px bg-gray-300" />
        <a href="#" className="flex items-center gap-1 text-sm font-medium text-[#EF4444] hover:text-[#DC2626]">
          pump.fun
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <h1 className="relative z-10 mb-6 max-w-4xl text-center text-6xl font-bold leading-tight tracking-tight text-[#1A1A1A]">
        Launch. Control. Automate.
      </h1>

      <p className="relative z-10 mb-12 max-w-2xl text-balance text-center text-lg leading-relaxed text-gray-600">
        Create your token on pump.fun with built in creator fee controlling tools. Auto claim rewards, add liquidity and market make your charts — 24/7 on autopilot.
      </p>

      <div className="relative z-10 mb-16 flex items-center gap-4">
        <Button
          size="lg"
          asChild
          className="rounded-full bg-[#EF4444] px-8 py-6 text-base font-medium text-white shadow-lg transition-all hover:bg-[#DC2626] hover:shadow-[0_0_20px_rgba(239,68,68,0.35)]"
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
          className="rounded-full border-gray-300 bg-white px-8 py-6 text-base font-medium text-[#1A1A1A] shadow-sm transition-all hover:bg-gray-50 hover:-translate-y-0.5"
        >
          <a href="/dashboard">
            <Play className="mr-2 h-5 w-5" />
            View Dashboard
          </a>
        </Button>
      </div>

      <div className="relative z-10 flex items-center gap-8">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Shield className="h-4 w-4 text-green-500" />
          <span>AES-256 Encrypted</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Lock className="h-4 w-4 text-blue-500" />
          <span>Non-Custodial</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Zap className="h-4 w-4 text-[#EF4444]" />
          <span>24/7 Automation</span>
        </div>
      </div>
    </main>
  )
}
