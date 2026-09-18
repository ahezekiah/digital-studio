import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import MotionProvider from "@/components/animation/MotionProvider";
import ScrollProgress from "@/components/animation/ScrollProgress";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name}'s Portfolio`
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: ['/og-image.png']
  },
  robots: {
    index: true,
    follow: true
  }
}


export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} ${jetBrainsMono.variable}`}>
        <MotionProvider>
          <ScrollProgress />
          {children}
        </MotionProvider>
        <Analytics/>
      </body>
    </html>
  );
}
