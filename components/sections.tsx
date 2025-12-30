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
          <h2 className="mb-3 text-center text-4xl font-bold tracking-tight text-[#1A1A1A]">
            What this unlocks
          </h2>
          <p className="mb-12 text-center text-base text-gray-600">
            Launch on pump.fun while sending creator fees to any recipient wallet.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="group relative flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-50 hover:shadow-md">
              <Shield className="mb-4 h-8 w-8 text-[#EF4444]" />
              <h3 className="mb-2 text-xl font-semibold text-[#1A1A1A]">Custom Fee Recipient</h3>
              <p className="text-gray-600">
                Send creator fees to any Solana wallet at launch.
              </p>
            </div>
            <div className="group relative flex h-full flex-col rounded-2xl border-2 border-[#EF4444]/20 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-50 hover:border-[#EF4444]/30 hover:shadow-lg hover:shadow-[#EF4444]/35">
              <div className="absolute right-4 top-4">
                <span className="rounded-full bg-[#EF4444]/10 px-2.5 py-0.5 text-xs font-medium text-[#EF4444]">
                  Core feature
                </span>
              </div>
              <Users className="mb-4 h-8 w-8 text-[#EF4444]" />
              <h3 className="mb-2 text-xl font-semibold text-[#1A1A1A]">Collaborative Launches</h3>
              <p className="text-gray-600">
                Launch for teams, DAOs, communities, partners.
              </p>
            </div>
            <div className="group relative flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-50 hover:shadow-md">
              <Repeat className="mb-4 h-8 w-8 text-[#EF4444]" />
              <h3 className="mb-2 text-xl font-semibold text-[#1A1A1A]">Non-custodial</h3>
              <p className="text-gray-600">
                You sign transactions. We never access private keys.
              </p>
            </div>
          </div>

          {/* Fee routing visual */}
          <div className="mt-16 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-white px-8 py-5 shadow-sm backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center gap-1.5">
                  <div className="h-10 w-10 rounded-full bg-gray-200" />
                  <span className="text-xs font-medium text-gray-600">Launch wallet</span>
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400" />
                <div className="flex flex-col items-center gap-1.5">
                  <div className="h-10 w-10 rounded-full bg-gray-200" />
                  <span className="text-xs font-medium text-gray-600">Token on pump.fun</span>
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400" />
                <div className="flex flex-col items-center gap-1.5">
                  <div className="h-10 w-10 rounded-full bg-[#EF4444]/20" />
                  <span className="text-xs font-medium text-gray-600">Fee recipient</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-[#EF4444]/10 px-3 py-1">
                <span className="text-xs font-semibold text-[#EF4444]">100% fees</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section separator */}
      <div className="flex items-center justify-center px-6 py-8">
        <div className="h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
      </div>

      {/* How it works */}
      <section className="flex flex-col items-center bg-gray-50 px-6 py-20">
        <div className="w-full max-w-6xl">
          <h2 className="mb-12 text-center text-4xl font-bold tracking-tight text-[#1A1A1A]">
            How it works
          </h2>
          
          {/* Desktop layout */}
          <div className="relative mb-8 hidden md:block">
            {/* Connecting line */}
            <div className="absolute left-0 right-0 top-8 h-0.5 bg-gray-300" />
            
            <div className="relative grid grid-cols-4 gap-6">
              <div className="relative flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="relative z-10 mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#EF4444] text-sm font-bold text-white">
                  1
                </div>
                <h3 className="mb-2 text-base font-semibold text-[#1A1A1A]">Fill token details</h3>
                <p className="text-center text-sm text-gray-600">Name, ticker, image, description</p>
              </div>
              <div className="relative flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="relative z-10 mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#EF4444] text-sm font-bold text-white">
                  2
                </div>
                <h3 className="mb-2 text-base font-semibold text-[#1A1A1A]">Choose fee recipient</h3>
                <p className="text-center text-sm text-gray-600">Wallet now, X account soon</p>
              </div>
              <div className="relative flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="relative z-10 mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#EF4444] text-sm font-bold text-white">
                  3
                </div>
                <h3 className="mb-2 text-base font-semibold text-[#1A1A1A]">Launch & sign</h3>
                <p className="text-center text-sm text-gray-600">Wallet-signed</p>
              </div>
              <div className="relative flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="relative z-10 mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#EF4444] text-sm font-bold text-white">
                  4
                </div>
                <h3 className="mb-2 text-base font-semibold text-[#1A1A1A]">Recipient claims fees</h3>
                <p className="text-center text-sm text-gray-600">On pump.fun</p>
              </div>
            </div>
          </div>

          {/* Mobile layout */}
          <div className="relative mb-8 md:hidden">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300" />
            <div className="space-y-8 pl-12">
              <div className="relative">
                <div className="absolute -left-12 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#EF4444] text-sm font-bold text-white">
                  1
                </div>
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                  <h3 className="mb-1.5 text-base font-semibold text-[#1A1A1A]">Fill token details</h3>
                  <p className="text-sm text-gray-600">Name, ticker, image, description</p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -left-12 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#EF4444] text-sm font-bold text-white">
                  2
                </div>
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                  <h3 className="mb-1.5 text-base font-semibold text-[#1A1A1A]">Choose fee recipient</h3>
                  <p className="text-sm text-gray-600">Wallet now, X account soon</p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -left-12 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#EF4444] text-sm font-bold text-white">
                  3
                </div>
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                  <h3 className="mb-1.5 text-base font-semibold text-[#1A1A1A]">Launch & sign</h3>
                  <p className="text-sm text-gray-600">Wallet-signed</p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -left-12 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#EF4444] text-sm font-bold text-white">
                  4
                </div>
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                  <h3 className="mb-1.5 text-base font-semibold text-[#1A1A1A]">Recipient claims fees</h3>
                  <p className="text-sm text-gray-600">On pump.fun</p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-gray-600">
            Fee recipient is permanent once the token is created.
          </p>
        </div>
      </section>

      {/* Use cases */}
      <section className="flex flex-col items-center px-6 py-20">
        <div className="w-full max-w-6xl">
          <h2 className="mb-3 text-center text-4xl font-bold tracking-tight text-[#1A1A1A]">
            Made for real launches
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-gray-50">
              <h3 className="mb-2 text-xl font-semibold text-[#1A1A1A]">Team Treasury</h3>
              <p className="text-gray-600">
                Send fees to a multisig/treasury wallet.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-gray-50">
              <h3 className="mb-2 text-xl font-semibold text-[#1A1A1A]">Influencer Collabs</h3>
              <p className="text-gray-600">
                Pay partners automatically without giving deploy access.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-gray-50">
              <h3 className="mb-2 text-xl font-semibold text-[#1A1A1A]">Community Funding</h3>
              <p className="text-gray-600">
                Fees fund community ops and incentives.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-gray-50">
              <h3 className="mb-2 text-xl font-semibold text-[#1A1A1A]">Experimental Drops</h3>
              <p className="text-gray-600">
                Test ideas without revenue drama.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + Final CTA */}
      <section className="flex flex-col items-center bg-gray-50 px-6 py-20">
        <div className="w-full max-w-4xl">
          <h2 className="mb-12 text-center text-4xl font-bold tracking-tight text-[#1A1A1A]">
            FAQ
          </h2>
          <Accordion type="single" collapsible className="mb-16 w-full">
            <AccordionItem value="item-1" className="border-gray-200">
              <AccordionTrigger className="text-left font-semibold text-[#1A1A1A]">
                Can I change the fee recipient after creation?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                No, it's permanent per token.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-gray-200">
              <AccordionTrigger className="text-left font-semibold text-[#1A1A1A]">
                Do I need the recipient's permission?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                No, any valid Solana address works.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-gray-200">
              <AccordionTrigger className="text-left font-semibold text-[#1A1A1A]">
                Does this give the recipient control of the token?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                No, it only sends creator fees.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-gray-200">
              <AccordionTrigger className="text-left font-semibold text-[#1A1A1A]">
                Is this safe?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                Non-custodial; wallet-signed; no private key access.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Final CTA */}
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm backdrop-blur-sm">
            <h3 className="mb-6 text-2xl font-bold text-[#1A1A1A]">
              Ready to launch with a custom fee recipient?
            </h3>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                asChild
                className="rounded-full bg-[#EF4444] px-8 py-6 text-base font-medium text-white shadow-lg transition-all hover:bg-[#DC2626] hover:shadow-[0_0_20px_rgba(239,68,68,0.35)]"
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
                className="rounded-full border-gray-300 bg-white px-8 py-6 text-base font-medium text-[#1A1A1A] shadow-sm transition-all hover:bg-gray-50 hover:-translate-y-0.5"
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

