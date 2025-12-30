"use client"

import { Header } from "@/components/header"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Upload,
  Copy,
  Wallet,
  Shield,
  Info,
  Rocket,
  BookOpen,
  ChevronRight,
  Plus,
  Minus,
} from "lucide-react"

export default function LaunchPage() {
  const [tokenName, setTokenName] = useState("")
  const [ticker, setTicker] = useState("")
  const [description, setDescription] = useState("")
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [feeRouting, setFeeRouting] = useState(true)
  const [feeRecipient, setFeeRecipient] = useState("")
  const [initialBuy, setInitialBuy] = useState(0)
  const [isWalletConnected, setIsWalletConnected] = useState(false)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleTickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTicker(e.target.value.toUpperCase())
  }

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText()
      setFeeRecipient(text)
    } catch (err) {
      // Fallback for older browsers
      console.error("Failed to read clipboard")
    }
  }

  const truncateAddress = (address: string) => {
    if (address.length <= 12) return address
    return `${address.slice(0, 4)}…${address.slice(-4)}`
  }

  const platformFee = 0.02
  const totalCost = platformFee + initialBuy

  return (
    <div className="min-h-screen bg-[#0B0D10]">
      <Header />
      <main className="px-6 py-12">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-2 text-4xl font-bold tracking-tight text-[#F5F7FA]">
            Launch with Sendly
          </h1>
          <p className="mb-8 text-[#A0A7B4]">
            Create your token on pump.fun with custom creator fee sending
          </p>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left Column - Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Token Details Card */}
              <div className="rounded-2xl border border-white/6 bg-[#14171C] p-6 shadow-sm">
                <h2 className="mb-6 text-xl font-semibold text-[#F5F7FA]">Token Details</h2>

                {/* Image Upload + Name/Ticker Row */}
                <div className="mb-6 flex flex-col gap-4 sm:flex-row">
                  {/* Compact Image Upload */}
                  <div className="shrink-0">
                    <Label className="mb-2 block text-sm">Token Image</Label>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />
                      <label
                        htmlFor="image-upload"
                        className="group relative flex h-32 w-32 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-white/6 bg-[#0B0D10] transition-colors hover:border-white/10 hover:bg-white/5"
                      >
                        {imagePreview ? (
                          <>
                            <img
                              src={imagePreview}
                              alt="Token preview"
                              className="h-full w-full rounded-lg object-cover"
                            />
                            <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/70 opacity-0 transition-opacity group-hover:opacity-100">
                              <span className="text-sm font-medium text-white">Change image</span>
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center gap-1.5 text-[#7B8290]">
                            <Upload className="h-6 w-6" />
                            <span className="text-xs font-medium">Upload</span>
                          </div>
                        )}
                      </label>
                    </div>
                  </div>

                  {/* Name and Ticker */}
                  <div className="flex-1 space-y-4">
                    <div>
                      <Label htmlFor="token-name" className="mb-2 block">
                        Name
                      </Label>
                      <Input
                        id="token-name"
                        placeholder="e.g. Creator Token"
                        value={tokenName}
                        onChange={(e) => setTokenName(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="ticker" className="mb-2 block">
                        Ticker
                      </Label>
                      <Input
                        id="ticker"
                        placeholder="e.g. CREAT"
                        value={ticker}
                        onChange={handleTickerChange}
                        maxLength={10}
                      />
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-4">
                  <div className="mb-2 flex items-center justify-between">
                    <Label htmlFor="description">Description</Label>
                    <span className="text-xs text-[#7B8290]">{description.length}/200</span>
                  </div>
                  <Textarea
                    id="description"
                    placeholder="Describe your token..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    maxLength={200}
                    className="min-h-[100px]"
                  />
                </div>
              </div>

              {/* Social Links Card */}
              <div className="rounded-2xl border border-white/6 bg-[#14171C] shadow-sm">
                <Accordion type="single" collapsible defaultValue="social">
                  <AccordionItem value="social" className="border-none">
                    <AccordionTrigger className="px-6 py-4 hover:no-underline">
                      <span className="text-xl font-semibold text-[#F5F7FA]">Add social links</span>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="website" className="mb-2 block">
                            Website URL
                          </Label>
                          <Input id="website" placeholder="https://..." type="url" />
                        </div>
                        <div>
                          <Label htmlFor="twitter" className="mb-2 block">
                            Twitter/X URL
                          </Label>
                          <Input id="twitter" placeholder="https://x.com/..." type="url" />
                        </div>
                        <div>
                          <Label htmlFor="telegram" className="mb-2 block">
                            Telegram URL
                          </Label>
                          <Input id="telegram" placeholder="https://t.me/..." type="url" />
                        </div>
                        <div>
                          <Label htmlFor="discord" className="mb-2 block">
                            Discord URL
                          </Label>
                          <Input id="discord" placeholder="https://discord.gg/..." type="url" />
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              {/* Creator Fee Routing Card */}
              <div className="rounded-2xl border border-white/6 bg-[#14171C] p-6 shadow-sm">
                <div className="mb-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-semibold text-[#F5F7FA]">Creator Fee Sending</h2>
                      <p className="mt-1 text-sm text-[#A0A7B4]">
                        Send creator fees to a different recipient instead of the launching wallet.
                      </p>
                    </div>
                    <Switch checked={feeRouting} onCheckedChange={setFeeRouting} />
                  </div>
                </div>

                {feeRouting ? (
                  <div className="space-y-4">
                    {/* Segmented Control */}
                    <div className="flex gap-2 rounded-lg border border-white/6 bg-[#0B0D10] p-1">
                      <button
                        type="button"
                        className="flex-1 rounded-md bg-[#14171C] px-4 py-2 text-sm font-medium text-[#F5F7FA] shadow-sm"
                      >
                        Wallet Address
                      </button>
                      <button
                        type="button"
                        disabled
                        className="flex-1 rounded-md px-4 py-2 text-sm font-medium text-[#7B8290] disabled:cursor-not-allowed"
                      >
                        <span className="flex items-center justify-center gap-2">
                          X Account
                          <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs">Soon</span>
                        </span>
                      </button>
                    </div>

                    {/* Fee Recipient Input */}
                    <div>
                      <Label htmlFor="fee-recipient" className="mb-2 block">
                        Fee recipient wallet
                      </Label>
                      <div className="relative">
                        <Input
                          id="fee-recipient"
                          placeholder="Solana wallet address"
                          value={feeRecipient}
                          onChange={(e) => setFeeRecipient(e.target.value)}
                          className="pr-20"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={handlePaste}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-[#A0A7B4] hover:text-[#F5F7FA]"
                        >
                          Paste
                        </Button>
                      </div>
                    </div>

                    {/* Fee Split Display */}
                    <div className="rounded-xl border-2 border-white/6 bg-[#0B0D10] p-6">
                      <div className="mb-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[#A0A7B4]">Recipient receives</span>
                          <span className="text-2xl font-bold text-[#22C55E]">100%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[#A0A7B4]">You receive</span>
                          <span className="text-2xl font-bold text-[#7B8290]">0%</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 text-xs text-[#7B8290]">
                        <Info className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>This wallet will be set as the creator and receive pump.fun creator fees.</span>
                      </div>
                    </div>

                    {/* Warning Callout */}
                    <div className="flex items-start gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-sm text-amber-400">
                      <Info className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>Fee recipient is permanent after launch.</span>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-lg border border-white/6 bg-[#0B0D10] p-4 text-sm text-[#A0A7B4]">
                    Creator fees will go to your connected wallet.
                  </div>
                )}
              </div>

              {/* Initial Buy Card */}
              <div className="rounded-2xl border border-white/6 bg-[#14171C] p-6 shadow-sm">
                <h2 className="mb-4 text-xl font-semibold text-[#F5F7FA]">Initial Buy (optional)</h2>
                <div className="mb-4">
                  <Label htmlFor="initial-buy" className="mb-2 block">
                    SOL Amount
                  </Label>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => setInitialBuy(Math.max(0, initialBuy - 0.1))}
                      className="h-10 w-10 border-white/6 bg-[#14171C] text-[#F5F7FA] hover:bg-[#171B21]"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input
                      id="initial-buy"
                      type="number"
                      step="0.1"
                      min="0"
                      value={initialBuy}
                      onChange={(e) => setInitialBuy(parseFloat(e.target.value) || 0)}
                      className="flex-1 text-center"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => setInitialBuy(initialBuy + 0.1)}
                      className="h-10 w-10 border-white/6 bg-[#14171C] text-[#F5F7FA] hover:bg-[#171B21]"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="mt-2 text-xs text-[#7B8290]">
                    Buy tokens immediately after creation. Recommended 0.5+ SOL.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Sticky Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-6 rounded-2xl border border-white/6 bg-[#171B21] p-6 shadow-sm">
                <h3 className="mb-6 text-lg font-semibold text-[#F5F7FA]">Launch Summary</h3>

                {/* Token Preview */}
                <div className="mb-6 flex items-center gap-3 rounded-lg border border-white/6 bg-[#0B0D10] p-3">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Token"
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-lg bg-white/5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="truncate font-medium text-[#F5F7FA]">
                      {tokenName || "Token Name"}
                    </div>
                    <div className="text-sm text-[#A0A7B4]">${ticker || "TICKER"}</div>
                  </div>
                </div>

                {/* Fee Recipient */}
                <div className="mb-6 space-y-2">
                  <div className="text-xs font-medium text-[#7B8290]">Fee Recipient</div>
                  {feeRouting && feeRecipient ? (
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-[#F5F7FA]">
                        {truncateAddress(feeRecipient)}
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-[#A0A7B4] hover:text-[#F5F7FA]"
                        onClick={() => navigator.clipboard.writeText(feeRecipient)}
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ) : (
                    <span className="text-sm text-[#A0A7B4]">Your connected wallet</span>
                  )}
                </div>

                {/* Fee Split */}
                <div className="mb-6 space-y-2 border-t border-white/6 pt-4">
                  <div className="text-xs font-medium text-[#7B8290]">Fee Split</div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#A0A7B4]">Recipient</span>
                      <span className="font-medium text-[#22C55E]">
                        {feeRouting ? "100%" : "0%"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#A0A7B4]">You</span>
                      <span className="font-medium text-[#F5F7FA]">
                        {feeRouting ? "0%" : "100%"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Cost Breakdown */}
                <div className="mb-6 space-y-2 border-t border-white/6 pt-4">
                  <div className="text-xs font-medium text-[#7B8290]">Cost Breakdown</div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#A0A7B4]">Platform fee</span>
                      <span className="font-medium text-[#F5F7FA]">{platformFee} SOL</span>
                    </div>
                    {initialBuy > 0 && (
                      <div className="flex justify-between">
                        <span className="text-[#A0A7B4]">Initial buy</span>
                        <span className="font-medium text-[#F5F7FA]">{initialBuy} SOL</span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-white/6 pt-2 font-semibold text-[#22C55E]">
                      <span>Estimated total</span>
                      <span>{totalCost} SOL</span>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <Button
                  className="mb-4 w-full rounded-full bg-[#22C55E] text-white shadow-lg transition-all hover:bg-[#16A34A] hover:shadow-[0_0_20px_rgba(34,197,94,0.35)]"
                  size="lg"
                  onClick={() => setIsWalletConnected(!isWalletConnected)}
                >
                  {isWalletConnected ? (
                    <>
                      <Rocket className="mr-2 h-5 w-5" />
                      Launch Token
                    </>
                  ) : (
                    <>
                      <Wallet className="mr-2 h-5 w-5" />
                      Connect Wallet
                    </>
                  )}
                </Button>

                <div className="mb-6 space-y-1 text-center text-xs text-[#7B8290]">
                  <div className="flex items-center justify-center gap-1">
                    <Shield className="h-3.5 w-3.5" />
                    <span>Wallet-signed. Non-custodial.</span>
                  </div>
                  <div>We never access your private keys.</div>
                </div>

                {/* Footer Links */}
                <div className="space-y-2 border-t border-white/6 pt-4">
                  <a
                    href="/dashboard"
                    className="flex items-center justify-between text-sm text-[#A0A7B4] transition-colors hover:text-[#22C55E]"
                  >
                    <span>Need to claim fees?</span>
                    <ChevronRight className="h-4 w-4" />
                  </a>
                  <a
                    href="/docs"
                    className="flex items-center justify-between text-sm text-[#A0A7B4] transition-colors hover:text-[#22C55E]"
                  >
                    <span>Read Docs</span>
                    <BookOpen className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
