import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

import { GeistSans } from "geist/font/sans"
import { JetBrains_Mono as JetBrainsMono } from "next/font/google"

const jetbrainsMono = JetBrainsMono({ subsets: ["latin"], variable: "--font-jetbrains-mono" })

export const metadata: Metadata = {
  title: "REELAX - Take mindful breaks. Scroll less. Live more.",
  description:
    "REELAX is a privacy-focused Chrome extension that prompts you to pause and reset after too much scrolling. Customizable, minimalist, and distraction-free.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
