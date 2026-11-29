import type { Metadata, Viewport } from "next"
import { Inter, Oswald } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { siteUrl } from "@/lib/site"
import "./globals.css"

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "cyrillic"] })
const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin", "cyrillic"] })

const title = "YBA Гайд — Your Bizarre Adventure на русском"
const description =
  "Тир-лист стендов, предметы, советы для новичков и FAQ по игре Your Bizarre Adventure в Roblox."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: ["YBA", "Your Bizarre Adventure", "Roblox", "стенды", "тир-лист", "гайд", "ЮБА"],
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: siteUrl,
    siteName: "YBA Гайд",
    title,
    description,
    images: [{ url: "images/hero.png", alt: "YBA Гайд" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["images/hero.png"],
  },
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
