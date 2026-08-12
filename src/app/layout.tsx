import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider, ThemeScript } from "@/components/site/theme-provider";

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
    default: "Claude Publishing — Independent Literary Imprint",
    template: "%s · Claude Publishing",
  },
  description:
    "Claude Publishing is an independent digital imprint continuing the editorial tradition of Claude Kendall & Co. (est. 1923). We publish literary fiction, memoir, and narrative nonfiction for Amazon KDP.",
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
    title: "Claude Publishing — Independent Literary Imprint",
    description:
      "An independent digital imprint continuing the editorial tradition of Claude Kendall & Co. (est. 1923). We publish literary fiction, memoir, and narrative nonfiction for Amazon KDP.",
    siteName: "Claude Publishing",
    type: "website",
    locale: "en_US",
    url: "https://claudepublishing.com",
    images: [
      {
        url: "/og-image.png",
        width: 1344,
        height: 768,
        alt: "Claude Publishing imprint catalogue",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Publishing — Independent Literary Imprint",
    description:
      "An independent digital imprint continuing the editorial tradition of Claude Kendall & Co. (est. 1923). We publish for Amazon KDP.",
    images: ["/og-image.png"],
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
      <head>
        {/* Runs synchronously before hydration to set the `.dark` class
            on <html> from localStorage / prefers-color-scheme. Prevents
            a flash of the wrong theme on first paint. */}
        <ThemeScript />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} font-body antialiased bg-background text-foreground`}
      >
        <ThemeProvider>{children}</ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
