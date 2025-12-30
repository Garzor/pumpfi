import { Shield, Users, Repeat, Rocket, BookOpen, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Sections() {
  return (
    <div className="w-full">
      {/* What this unlocks */}
      <section className="flex flex-col items-center px-6 py-20">
        <div className="w-full max-w-6xl">
          <h2 className="mb-3 text-center text-4xl font-bold tracking-tight text-[#F5F7FA]">
            What this unlocks
          </h2>
          <p className="mb-12 text-center text-base text-[#7B8290]">
            Launch on pump.fun while sending creator fees to any recipient wallet.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="group relative flex h-full flex-col rounded-2xl border border-white/6 bg-[#14171C] p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#171B21] hover:shadow-md">
              <Shield className="mb-4 h-8 w-8 text-[#22C55E]" />
              <h3 className="mb-2 text-xl font-semibold text-[#F5F7FA]">Custom Fee Recipient</h3>
              <p className="text-[#A0A7B4]">
                Send creator fees to any Solana wallet at launch.
              </p>
            </div>
            <div className="group relative flex h-full flex-col rounded-2xl border-2 border-[#22C55E]/20 bg-[#14171C] p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#171B21] hover:border-[#22C55E]/30 hover:shadow-lg hover:shadow-[#22C55E]/35">
              <div className="absolute right-4 top-4">
                <span className="rounded-full bg-[#22C55E]/10 px-2.5 py-0.5 text-xs font-medium text-[#22C55E]">
                  Core feature
                </span>
              </div>
              <Users className="mb-4 h-8 w-8 text-[#22C55E]" />
              <h3 className="mb-2 text-xl font-semibold text-[#F5F7FA]">Collaborative Launches</h3>
              <p className="text-[#A0A7B4]">
                Launch for teams, DAOs, communities, partners.
              </p>
            </div>
            <div className="group relative flex h-full flex-col rounded-2xl border border-white/6 bg-[#14171C] p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#171B21] hover:shadow-md">
              <Repeat className="mb-4 h-8 w-8 text-[#22C55E]" />
              <h3 className="mb-2 text-xl font-semibold text-[#F5F7FA]">Non-custodial</h3>
              <p className="text-[#A0A7B4]">
                You sign transactions. We never access private keys.
              </p>
            </div>
          </div>

          {/* Fee routing visual */}
          <div className="mt-16 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-white/6 bg-[#14171C] px-8 py-5 shadow-sm backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center gap-1.5">
                  <div className="h-10 w-10 rounded-full bg-white/10" />
                  <span className="text-xs font-medium text-[#A0A7B4]">Launch wallet</span>
                </div>
                <ArrowRight className="h-4 w-4 text-[#7B8290]" />
                <div className="flex flex-col items-center gap-1.5">
                  <div className="h-10 w-10 rounded-full bg-white/10" />
                  <span className="text-xs font-medium text-[#A0A7B4]">Token on pump.fun</span>
                </div>
                <ArrowRight className="h-4 w-4 text-[#7B8290]" />
                <div className="flex flex-col items-center gap-1.5">
                  <div className="h-10 w-10 rounded-full bg-[#22C55E]/20" />
                  <span className="text-xs font-medium text-[#A0A7B4]">Fee recipient</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-[#22C55E]/10 px-3 py-1">
                <span className="text-xs font-semibold text-[#22C55E]">100% fees</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section separator */}
      <div className="flex items-center justify-center px-6 py-8">
        <div className="h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-white/6 to-transparent" />
      </div>

      {/* How it works */}
      <section className="flex flex-col items-center bg-[#14171C] px-6 py-20">
        <div className="w-full max-w-6xl">
          <h2 className="mb-12 text-center text-4xl font-bold tracking-tight text-[#F5F7FA]">
            How it works
          </h2>
          
          {/* Desktop layout */}
          <div className="relative mb-8 hidden md:block">
            {/* Connecting line */}
            <div className="absolute left-0 right-0 top-8 h-0.5 bg-white/6" />
            
            <div className="relative grid grid-cols-4 gap-6">
              <div className="relative flex flex-col items-center rounded-xl border border-white/6 bg-[#14171C] p-6 shadow-sm">
                <div className="relative z-10 mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#22C55E] text-sm font-bold text-white">
                  1
                </div>
                <h3 className="mb-2 text-base font-semibold text-[#F5F7FA]">Fill token details</h3>
                <p className="text-center text-sm text-[#A0A7B4]">Name, ticker, image, description</p>
              </div>
              <div className="relative flex flex-col items-center rounded-xl border border-white/6 bg-[#14171C] p-6 shadow-sm">
                <div className="relative z-10 mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#22C55E] text-sm font-bold text-white">
                  2
                </div>
                <h3 className="mb-2 text-base font-semibold text-[#F5F7FA]">Choose fee recipient</h3>
                <p className="text-center text-sm text-[#A0A7B4]">Wallet now, X account soon</p>
              </div>
              <div className="relative flex flex-col items-center rounded-xl border border-white/6 bg-[#14171C] p-6 shadow-sm">
                <div className="relative z-10 mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#22C55E] text-sm font-bold text-white">
                  3
                </div>
                <h3 className="mb-2 text-base font-semibold text-[#F5F7FA]">Launch & sign</h3>
                <p className="text-center text-sm text-[#A0A7B4]">Wallet-signed</p>
              </div>
              <div className="relative flex flex-col items-center rounded-xl border border-white/6 bg-[#14171C] p-6 shadow-sm">
                <div className="relative z-10 mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#22C55E] text-sm font-bold text-white">
                  4
                </div>
                <h3 className="mb-2 text-base font-semibold text-[#F5F7FA]">Recipient claims fees</h3>
                <p className="text-center text-sm text-[#A0A7B4]">On pump.fun</p>
              </div>
            </div>
          </div>

          {/* Mobile layout */}
          <div className="relative mb-8 md:hidden">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-white/6" />
            <div className="space-y-8 pl-12">
              <div className="relative">
                <div className="absolute -left-12 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#22C55E] text-sm font-bold text-white">
                  1
                </div>
                <div className="rounded-xl border border-white/6 bg-[#14171C] p-4 shadow-sm">
                  <h3 className="mb-1.5 text-base font-semibold text-[#F5F7FA]">Fill token details</h3>
                  <p className="text-sm text-[#A0A7B4]">Name, ticker, image, description</p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -left-12 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#22C55E] text-sm font-bold text-white">
                  2
                </div>
                <div className="rounded-xl border border-white/6 bg-[#14171C] p-4 shadow-sm">
                  <h3 className="mb-1.5 text-base font-semibold text-[#F5F7FA]">Choose fee recipient</h3>
                  <p className="text-sm text-[#A0A7B4]">Wallet now, X account soon</p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -left-12 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#22C55E] text-sm font-bold text-white">
                  3
                </div>
                <div className="rounded-xl border border-white/6 bg-[#14171C] p-4 shadow-sm">
                  <h3 className="mb-1.5 text-base font-semibold text-[#F5F7FA]">Launch & sign</h3>
                  <p className="text-sm text-[#A0A7B4]">Wallet-signed</p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -left-12 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#22C55E] text-sm font-bold text-white">
                  4
                </div>
                <div className="rounded-xl border border-white/6 bg-[#14171C] p-4 shadow-sm">
                  <h3 className="mb-1.5 text-base font-semibold text-[#F5F7FA]">Recipient claims fees</h3>
                  <p className="text-sm text-[#A0A7B4]">On pump.fun</p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-[#7B8290]">
            Fee recipient is permanent once the token is created.
          </p>
        </div>
      </section>

      {/* Use cases */}
      <section className="flex flex-col items-center px-6 py-20">
        <div className="w-full max-w-6xl">
          <h2 className="mb-3 text-center text-4xl font-bold tracking-tight text-[#F5F7FA]">
            Made for real launches
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-white/6 bg-[#14171C] p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#171B21]">
              <h3 className="mb-2 text-xl font-semibold text-[#F5F7FA]">Team Treasury</h3>
              <p className="text-[#A0A7B4]">
                Send fees to a multisig/treasury wallet.
              </p>
            </div>
            <div className="rounded-xl border border-white/6 bg-[#14171C] p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#171B21]">
              <h3 className="mb-2 text-xl font-semibold text-[#F5F7FA]">Influencer Collabs</h3>
              <p className="text-[#A0A7B4]">
                Pay partners automatically without giving deploy access.
              </p>
            </div>
            <div className="rounded-xl border border-white/6 bg-[#14171C] p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#171B21]">
              <h3 className="mb-2 text-xl font-semibold text-[#F5F7FA]">Community Funding</h3>
              <p className="text-[#A0A7B4]">
                Fees fund community ops and incentives.
              </p>
            </div>
            <div className="rounded-xl border border-white/6 bg-[#14171C] p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#171B21]">
              <h3 className="mb-2 text-xl font-semibold text-[#F5F7FA]">Experimental Drops</h3>
              <p className="text-[#A0A7B4]">
                Test ideas without revenue drama.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + Final CTA */}
      <section className="flex flex-col items-center bg-[#14171C] px-6 py-20">
        <div className="w-full max-w-4xl">
          <h2 className="mb-12 text-center text-4xl font-bold tracking-tight text-[#F5F7FA]">
            FAQ
          </h2>
          <Accordion type="single" collapsible className="mb-16 w-full">
            <AccordionItem value="item-1" className="border-white/6">
              <AccordionTrigger className="text-left font-semibold text-[#F5F7FA]">
                Can I change the fee recipient after creation?
              </AccordionTrigger>
              <AccordionContent className="text-[#A0A7B4]">
                No, it's permanent per token.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-white/6">
              <AccordionTrigger className="text-left font-semibold text-[#F5F7FA]">
                Do I need the recipient's permission?
              </AccordionTrigger>
              <AccordionContent className="text-[#A0A7B4]">
                No, any valid Solana address works.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-white/6">
              <AccordionTrigger className="text-left font-semibold text-[#F5F7FA]">
                Does this give the recipient control of the token?
              </AccordionTrigger>
              <AccordionContent className="text-[#A0A7B4]">
                No, it only sends creator fees.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-white/6">
              <AccordionTrigger className="text-left font-semibold text-[#F5F7FA]">
                Is this safe?
              </AccordionTrigger>
              <AccordionContent className="text-[#A0A7B4]">
                Non-custodial; wallet-signed; no private key access.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Final CTA */}
          <div className="rounded-2xl border border-white/6 bg-[#14171C] p-8 text-center shadow-sm backdrop-blur-sm">
            <h3 className="mb-6 text-2xl font-bold text-[#F5F7FA]">
              Ready to launch with a custom fee recipient?
            </h3>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                asChild
                className="rounded-full bg-[#22C55E] px-8 py-6 text-base font-medium text-white shadow-lg transition-all hover:bg-[#16A34A] hover:shadow-[0_0_20px_rgba(34,197,94,0.35)]"
              >
                <a href="/launch">
                  <Rocket className="mr-2 h-5 w-5" />
                  Launch Token
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="rounded-full border-white/6 bg-[#14171C] px-8 py-6 text-base font-medium text-[#F5F7FA] shadow-sm transition-all hover:bg-[#171B21] hover:-translate-y-0.5"
              >
                <a href="/docs">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Read Docs
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

