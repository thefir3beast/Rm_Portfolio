import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rohit Menon | ML Engineer",
  description:
    "ML Engineer specializing in production LLM systems and computer vision. Tech lead at RecVue building enterprise AI. Published researcher with 2 first-author papers.",
  keywords: [
    "ML Engineer",
    "Machine Learning",
    "LLM",
    "AI",
    "Computer Vision",
    "Deep Learning",
    "PyTorch",
    "Production ML",
  ],
  authors: [{ name: "Rohit Menon" }],
  openGraph: {
    title: "Rohit Menon | ML Engineer",
    description: "ML Engineer building production AI systems",
    url: "https://yoursite.com",
    siteName: "Rohit Menon Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
