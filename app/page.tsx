import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Sections } from "@/components/sections"

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Sections />
    </div>
  )
}
