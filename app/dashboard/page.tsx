import { Header } from "@/components/header"
import { Wallet } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#0B0D10]">
      <Header />
      <main className="flex flex-col items-center justify-center px-6 py-32">
        <div className="w-full max-w-2xl text-center">
          <Wallet className="mx-auto mb-6 h-16 w-16 text-[#22C55E]" />
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-[#F5F7FA]">
            Dashboard
          </h1>
          <p className="mb-2 text-lg text-[#A0A7B4]">
            Your launched tokens, fee earnings, and claims will appear here.
          </p>
          <p className="text-base text-[#7B8290]">
            Coming soon.
          </p>
        </div>
      </main>
    </div>
  )
}

