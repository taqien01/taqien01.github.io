import type { Metadata } from "next"
import { Bricolage_Grotesque } from "next/font/google"
import localFont from "next/font/local"

import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
})

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
})

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["500", "600", "700"],
  display: "swap",
})

const siteUrl = "https://taqien01.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Reza Muttaqien — Mobile Engineer",
    template: "%s · Reza Muttaqien",
  },
  description:
    "Mobile engineer in Jakarta. Seven-plus years building Flutter, Expo and native Android apps for Indonesian operators — plantations, dealerships, couriers, marketplaces — plus the TypeScript APIs behind them.",
  keywords: [
    "Reza Muttaqien",
    "Mobile Engineer",
    "Flutter Developer",
    "React Native",
    "Expo",
    "Android Developer",
    "Next.js",
    "Jakarta",
  ],
  authors: [{ name: "Reza Muttaqien", url: "https://github.com/taqien01" }],
  creator: "Reza Muttaqien",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Reza Muttaqien",
    title: "Reza Muttaqien — Mobile Engineer",
    description:
      "Flutter, Expo and native Android apps in production across Indonesia, plus the TypeScript APIs behind them.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reza Muttaqien — Mobile Engineer",
    description:
      "Flutter, Expo and native Android apps in production across Indonesia, plus the TypeScript APIs behind them.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
