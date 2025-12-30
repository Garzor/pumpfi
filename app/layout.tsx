import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PumpFi - Decide where fees go",
  description: "Create real pump.fun tokens and send creator fees to any wallet.",
  generator: "v0.app",
  icons: {
    icon: "/pumpfi.png",
    apple: "/pumpfi.png",
  },
  openGraph: {
    title: "PumpFi - Decide where fees go",
    description: "Create real pump.fun tokens and send creator fees to any wallet.",
    images: [
      {
        url: "/pumpfi.png",
        width: 1200,
        height: 630,
        alt: "PumpFi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PumpFi - Decide where fees go",
    description: "Create real pump.fun tokens and send creator fees to any wallet.",
    images: ["/pumpfi.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geist.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
