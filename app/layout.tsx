import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Toaster } from "sonner"
import "./globals.css"
import { Suspense } from "react"
import DynamicFavicon from "@/components/dynamic-favicon"
import Script from "next/script"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: {
    default: "Gradient Avatar Generator",
    template: "%s | Gradient Avatar Generator"
  },
  description: "Create beautiful gradient avatars with customizable colors, patterns, and styles. Generate unique profile pictures, social media avatars, and digital identities with our advanced gradient circle generator.",
  keywords: [
    "gradient avatar",
    "avatar generator",
    "profile picture",
    "gradient circle",
    "custom avatar",
    "social media avatar",
    "digital identity",
    "color gradient",
    "avatar maker",
    "profile photo generator"
  ],
  authors: [{ name: "Gradient Avatar Generator" }],
  creator: "Gradient Avatar Generator",
  publisher: "Gradient Avatar Generator",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://blor.pages.dev"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://blor.pages.dev",
    title: "Gradient Avatar Generator - Create Beautiful Custom Avatars",
    description: "Generate stunning gradient avatars with customizable colors and patterns. Perfect for social media, gaming, and digital profiles.",
    siteName: "Gradient Avatar Generator",
    images: [
      {
        url: "/favicon/arctic-aurora-gradient-avatar.png",
        width: 1200,
        height: 630,
        alt: "Gradient Avatar Generator - Beautiful gradient avatars",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gradient Avatar Generator - Create Beautiful Custom Avatars",
    description: "Generate stunning gradient avatars with customizable colors and patterns. Perfect for social media, gaming, and digital profiles.",
    images: ["/favicon/arctic-aurora-gradient-avatar.png"],
    creator: "@gradientavatar",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  category: "technology",
  classification: "Avatar Generator Tool",
  referrer: "origin-when-cross-origin",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  icons: {
    icon: [
      { url: "/favicon/arctic-aurora-gradient-avatar.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/forest-dream-gradient-avatar.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon/peach-fuzz-gradient-avatar.png",
    apple: [
      { url: "/favicon/tropical-sunset-gradient-avatar.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
  other: {
    "application-name": "Gradient Avatar Generator",
    "apple-mobile-web-app-title": "Gradient Avatar",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "mobile-web-app-capable": "yes",
    "msapplication-TileColor": "#000000",
    "msapplication-config": "/browserconfig.xml",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <DynamicFavicon />
      </head>
      <body className={`font-sans ${inter.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Toaster position="bottom-right" />
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "your-cloudflare-beacon-token"}'
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
