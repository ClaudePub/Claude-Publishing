import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://claudepublishing.com"),
  title: "Claude Publishing — A Century of Literary Excellence, Powered by Tomorrow's Intelligence",
  description:
    "Claude Publishing is an elite digital publishing firm. Exclusive Amazon KDP distribution, proprietary AI editorial technology, and a global syndicate of 200+ institutional partners.",
  keywords: [
    "Claude Publishing",
    "digital publishing",
    "Amazon KDP",
    "AI editorial",
    "ghostwriting agency",
    "book publishing",
    "manuscript analysis",
    "OpenRouter",
    "DeepSeek",
  ],
  authors: [{ name: "Claude Publishing" }],
  alternates: {
    canonical: "https://claudepublishing.com",
  },
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Claude Publishing — Heritage Modernism",
    description:
      "A century-old publishing house ethos, powered by cutting-edge AI. Exclusive Amazon KDP distribution and a proprietary author-first dashboard.",
    siteName: "Claude Publishing",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1344,
        height: 768,
        alt: "Claude Publishing — A Century of Literary Excellence, Powered by Tomorrow's Intelligence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Publishing",
    description:
      "A century of literary excellence. Powered by tomorrow's intelligence.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} font-body antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
