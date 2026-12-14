import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sriram K — AI/ML Engineer | Data Scientist",
    template: "%s | Sriram K",
  },
  description:
    "Portfolio of Sriram K — AI/ML Engineer and Data Scientist building computer vision, machine learning, RAG, and vector-search systems on AWS.",
  keywords: [
    "Sriram K",
    "AI/ML Engineer",
    "Data Scientist",
    "Machine Learning",
    "Computer Vision",
    "Visual Search",
    "CLIP",
    "DINOv2",
    "DINOv3",
    "YOLOv8",
    "RF-DETR",
    "OpenSearch",
    "S3 Vectors",
    "AWS SageMaker",
    "Chennai",
  ],
  authors: [{ name: "Sriram K" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Sriram K — AI/ML Engineer | Data Scientist",
    description:
      "Data by profession. Humor by passion. Building intelligent ML, computer vision, and cloud systems that work beyond the notebook.",
    siteName: "Sriram K",
  },
  twitter: {
    card: "summary",
    title: "Sriram K — AI/ML Engineer | Data Scientist",
    description:
      "AI/ML Engineer working across machine learning, computer vision, and AWS cloud infrastructure.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text-primary)] antialiased">
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
