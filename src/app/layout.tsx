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
  title: {
    default: "Claude Publishing — A Century of Literary Excellence, Powered by Tomorrow's Intelligence",
    template: "%s · Claude Publishing",
  },
  description:
    "Claude Publishing is the modern continuation of Claude Kendall & Co. (est. 1923) — an elite digital publishing house distributing exclusively through Amazon KDP across 41 countries, powered by proprietary AI editorial technology and trusted by 200+ institutional partners.",
  keywords: [
    "Claude Publishing",
    "Claude Kendall",
    "digital publishing",
    "Amazon KDP",
    "AI editorial",
    "ghostwriting agency",
    "book publishing",
    "manuscript analysis",
    "OpenRouter",
    "DeepSeek",
    "heritage publisher",
    "literary publisher",
    "ebook publishing",
  ],
  authors: [{ name: "Claude Publishing" }],
  creator: "Claude Publishing",
  publisher: "Claude Publishing",
  alternates: {
    canonical: "https://claudepublishing.com",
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
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  openGraph: {
    title: "Claude Publishing — Heritage Modernism",
    description:
      "A century-old publishing house ethos (continuation of Claude Kendall & Co., est. 1923), powered by cutting-edge AI. Exclusive Amazon KDP distribution across 41 countries and a proprietary author-first dashboard.",
    siteName: "Claude Publishing",
    type: "website",
    locale: "en_US",
    url: "https://claudepublishing.com",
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
    title: "Claude Publishing — A Century of Literary Excellence",
    description:
      "The modern continuation of Claude Kendall & Co. (est. 1923). Powered by tomorrow's intelligence. Exclusive Amazon KDP distribution across 41 countries.",
    images: ["/og-image.png"],
    creator: "@claudepub",
  },
  category: "publishing",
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
