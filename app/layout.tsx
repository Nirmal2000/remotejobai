import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RemoteJobAI - AI Jobs & AI Training Opportunities",
  description: "Find top AI jobs and AI training opportunities. Connect with leading companies hiring AI engineers, ML specialists, and AI trainers. Apply to remote and onsite positions.",
  keywords: "AI jobs, artificial intelligence jobs, machine learning jobs, AI training, prompt engineering, computer vision jobs, NLP jobs",
  authors: [{ name: "RemoteJobAI" }],
  openGraph: {
    title: "RemoteJobAI - AI Jobs & AI Training Opportunities",
    description: "Find top AI jobs and AI training opportunities. Connect with leading companies hiring AI engineers, ML specialists, and AI trainers.",
    url: "https://remotejobai.com",
    siteName: "RemoteJobAI",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "RemoteJobAI - AI Jobs & AI Training Opportunities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RemoteJobAI - AI Jobs & AI Training Opportunities",
    description: "Find top AI jobs and AI training opportunities. Connect with leading companies hiring AI engineers, ML specialists, and AI trainers.",
    images: ["/images/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
