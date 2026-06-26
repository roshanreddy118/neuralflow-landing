import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "NeuralFlow — AI-Driven Data Automation Platform",
  description:
    "NeuralFlow is a next-generation AI automation platform that transforms raw data into intelligent workflows. Automate, analyze, and accelerate your pipeline at scale.",
  keywords: [
    "AI automation",
    "data pipeline",
    "machine learning platform",
    "workflow automation",
    "NeuralFlow",
    "SaaS",
  ],
  authors: [{ name: "NeuralFlow" }],
  creator: "NeuralFlow",
  metadataBase: new URL("https://neuralflow.vercel.app"),
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    type: "website",
    url: "https://neuralflow.vercel.app",
    title: "NeuralFlow — AI-Driven Data Automation Platform",
    description:
      "Transform raw data into intelligent workflows. Automate, analyze, and accelerate your pipeline at scale with NeuralFlow.",
    siteName: "NeuralFlow",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NeuralFlow AI Automation Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuralFlow — AI-Driven Data Automation Platform",
    description:
      "Transform raw data into intelligent workflows. Automate at scale with NeuralFlow.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
