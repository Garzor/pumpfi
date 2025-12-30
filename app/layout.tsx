import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Sendly - Decide where fees go",
  description: "Create real pump.fun tokens and send creator fees to any wallet.",
  generator: "v0.app",
  icons: {
    icon: "/SENDLYpfp.png",
    apple: "/SENDLYpfp.png",
  },
  openGraph: {
    title: "Sendly - Decide where fees go",
    description: "Create real pump.fun tokens and send creator fees to any wallet.",
    images: [
      {
        url: "/SENDLYpfp.png",
        width: 1200,
        height: 630,
        alt: "Sendly",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sendly - Decide where fees go",
    description: "Create real pump.fun tokens and send creator fees to any wallet.",
    images: ["/SENDLYpfp.png"],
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
