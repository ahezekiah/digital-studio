import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import MotionProvider from "@/components/animation/MotionProvider";
import ScrollProgress from "@/components/animation/ScrollProgress";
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
  title: {
    default: 'Amanda Hezekiah | Developer & Designer',
    template: '%s | Amanda Hezekiah'
  },
  description: "Portfolio of Amanda Hezekiah, a Front & Full-Stack Developer and UI/UX & Graphic Designer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} ${jetBrainsMono.variable}`}>
        <MotionProvider>
          <ScrollProgress />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
