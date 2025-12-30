import { Header } from "@/components/header"
import { Wallet } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="flex flex-col items-center justify-center px-6 py-32">
        <div className="w-full max-w-2xl text-center">
          <Wallet className="mx-auto mb-6 h-16 w-16 text-[#EF4444]" />
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-[#1A1A1A]">
            Dashboard
          </h1>
          <p className="mb-2 text-lg text-gray-600">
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

