import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/lib/theme-provider"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mohamedlaminkoroma.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mohamed Lamin Koroma - Aspiring Software Engineer",
    template: "%s | Mohamed Lamin Koroma",
  },
  description:
    "Software Engineering student from Freetown, Sierra Leone. Building practical systems with a focus on automation, mobile apps, and system-level tools.",
  generator: "v0.app",
  applicationName: "Mohamed Lamin Koroma Portfolio",
  authors: [{ name: "Mohamed Lamin Koroma" }],
  creator: "Mohamed Lamin Koroma",
  publisher: "Mohamed Lamin Koroma",
  keywords: [
    "Mohamed Lamin Koroma",
    "Software Engineer",
    "Software Engineering student",
    "Freetown",
    "Sierra Leone",
    "Automation",
    "Mobile apps",
    "System tools",
    "Portfolio",
    "Web developer",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Mohamed Lamin Koroma Portfolio",
    title: "Mohamed Lamin Koroma - Aspiring Software Engineer",
    description:
      "Software Engineering student from Freetown, Sierra Leone. Building practical systems with a focus on automation, mobile apps, and system-level tools.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Lamin Koroma - Aspiring Software Engineer",
    description:
      "Software Engineering student from Freetown, Sierra Leone. Building practical systems with a focus on automation, mobile apps, and system-level tools.",
  },
  verification: {
    google: "oo7v-ZqyQXeznQPOhv55B38_dWsgmY7smXQDFYLBC3Y",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mohamed Lamin Koroma",
    url: siteUrl,
    jobTitle: "Aspiring Software Engineer",
    description:
      "Software Engineering student from Freetown, Sierra Leone. Building practical systems with a focus on automation, mobile apps, and system-level tools.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Freetown",
      addressCountry: "Sierra Leone",
    },
  }

  return (
    <html lang="en" suppressHydrationWarning className="bg-background">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
