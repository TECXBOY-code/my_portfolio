import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/lib/theme-provider"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  metadataBase: new URL("https://mohamedlaminkoroma.vercel.app"),
  title: "Mohamed Lamin Koroma | Software Engineer & Systems Builder",
  description:
    "Software engineering student in Freetown, Sierra Leone, building practical systems for education, infrastructure and everyday problems.",
  openGraph: {
    title: "Mohamed Lamin Koroma | Software Engineer & Systems Builder",
    description:
      "Software engineering student in Freetown, Sierra Leone, building practical systems for education, infrastructure and everyday problems.",
    url: "https://mohamedlaminkoroma.vercel.app",
    siteName: "Mohamed Lamin Koroma",
    images: [
      {
        url: "/mohamed-profile-2027.JPG",
        width: 3829,
        height: 3829,
        alt: "Mohamed Lamin Koroma",
      },
    ],
    locale: "en_SL",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
