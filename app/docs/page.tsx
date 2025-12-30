import { Header } from "@/components/header"
import { BookOpen, Shield, Rocket, ArrowRight, Info } from "lucide-react"

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-[#0B0D10]">
      <Header />
      <main className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <BookOpen className="mx-auto mb-4 h-16 w-16 text-[#22C55E]" />
            <h1 className="mb-4 text-5xl font-bold tracking-tight text-[#F5F7FA]">
              Documentation
            </h1>
            <p className="text-lg text-[#A0A7B4]">
              Learn how to launch tokens with custom creator fee routing
            </p>
          </div>

          <div className="space-y-12">
            {/* What it is */}
            <section className="rounded-2xl border border-white/6 bg-[#14171C] p-8 shadow-sm">
              <h2 className="mb-4 text-2xl font-semibold text-[#F5F7FA]">What it is</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-[#A0A7B4]">
                  Sendly enables you to launch tokens on pump.fun while sending creator fees to any Solana wallet address.
                  This allows teams, DAOs, influencers, and communities to automatically distribute fees without giving deploy access or managing revenue splits manually.
                </p>
                <p className="mt-4 text-[#A0A7B4]">
                  The fee recipient is set at token creation and is permanent—ensuring clear ownership and automated fee distribution from day one.
                </p>
              </div>
            </section>

            {/* How it works */}
            <section className="rounded-2xl border border-white/6 bg-[#14171C] p-8 shadow-sm">
              <h2 className="mb-6 text-2xl font-semibold text-[#F5F7FA]">How it works</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-sm font-bold text-white">
                    1
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-[#F5F7FA]">Fill token details</h3>
                    <p className="text-[#A0A7B4]">
                      Enter your token name, ticker, image, and description. These details will appear on pump.fun.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-sm font-bold text-white">
                    2
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-[#F5F7FA]">Choose fee recipient</h3>
                    <p className="text-[#A0A7B4]">
                      Enter a Solana wallet address to receive creator fees. Currently, wallet addresses are supported. X account sending is coming soon.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-sm font-bold text-white">
                    3
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-[#F5F7FA]">Launch & sign</h3>
                    <p className="text-[#A0A7B4]">
                      Connect your wallet and sign the transaction. The token will be created on pump.fun with your custom fee recipient configured.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-sm font-bold text-white">
                    4
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-[#F5F7FA]">Recipient claims fees</h3>
                    <p className="text-[#A0A7B4]">
                      The fee recipient can claim creator fees directly on pump.fun. All fees go to the specified wallet automatically.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section className="rounded-2xl border border-white/6 bg-[#14171C] p-8 shadow-sm">
              <h2 className="mb-6 text-2xl font-semibold text-[#F5F7FA]">FAQ</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 font-semibold text-[#F5F7FA]">
                    Can I change the fee recipient after creation?
                  </h3>
                  <p className="text-[#A0A7B4]">
                    No, the fee recipient is permanent once the token is created. This ensures transparency and prevents disputes.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold text-[#F5F7FA]">
                    Do I need the recipient's permission?
                  </h3>
                  <p className="text-[#A0A7B4]">
                    No, any valid Solana address works. The recipient will receive fees automatically when they claim on pump.fun.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold text-[#F5F7FA]">
                    Does this give the recipient control of the token?
                  </h3>
                  <p className="text-[#A0A7B4]">
                    No, it only sends creator fees. The recipient has no control over the token itself—only the fees that are generated.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold text-[#F5F7FA]">
                    Is this safe?
                  </h3>
                  <p className="text-[#A0A7B4]">
                    Yes. Sendly is non-custodial—you sign transactions with your wallet. We never access your private keys or hold your funds.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold text-[#F5F7FA]">
                    What happens if I don't set a fee recipient?
                  </h3>
                  <p className="text-[#A0A7B4]">
                    If you don't enable fee sending, creator fees will go to your connected wallet by default, just like a standard pump.fun launch.
                  </p>
                </div>
              </div>
            </section>

            {/* CTA */}
            <div className="rounded-2xl border border-white/6 bg-[#14171C] p-8 text-center shadow-sm">
              <Rocket className="mx-auto mb-4 h-12 w-12 text-[#22C55E]" />
              <h2 className="mb-2 text-2xl font-bold text-[#F5F7FA]">Ready to launch?</h2>
              <p className="mb-6 text-[#A0A7B4]">
                Create your token with custom fee sending in minutes.
              </p>
              <a
                href="/launch"
                className="inline-flex items-center gap-2 rounded-full bg-[#22C55E] px-8 py-3 text-base font-medium text-white shadow-lg transition-all hover:bg-[#16A34A] hover:shadow-[0_0_20px_rgba(34,197,94,0.35)]"
              >
                Launch Token
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
