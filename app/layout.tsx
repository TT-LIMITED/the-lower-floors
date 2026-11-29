import type { Metadata, Viewport } from "next"
import { Inter, Oswald } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css"

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "cyrillic"] })
const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin", "cyrillic"] })

export const metadata: Metadata = {
  title: "YBA Гайд — Your Bizarre Adventure на русском",
  description: "Тир-лист стендов, предметы, советы для новичков и FAQ по игре Your Bizarre Adventure в Roblox.",
}

export const viewport: Viewport = {
  themeColor: "#0d0814",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${inter.variable} ${oswald.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
