import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ROZEL_CONFIG } from "@/data/config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-label",
  display: "swap",
  weight: ["500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#0B0D0E",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: `${ROZEL_CONFIG.name} — ${ROZEL_CONFIG.title}`,
  description: ROZEL_CONFIG.description,
  metadataBase: new URL("https://rosel-portfolio.vercel.app"),
  openGraph: {
    title: `${ROZEL_CONFIG.name} — ${ROZEL_CONFIG.title}`,
    description: ROZEL_CONFIG.description,
    url: "https://rosel-portfolio.vercel.app",
    siteName: "ROZEL Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/po_rosel_portrait.png",
        width: 800,
        height: 800,
        alt: `${ROZEL_CONFIG.name} — ${ROZEL_CONFIG.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${ROZEL_CONFIG.name} — ${ROZEL_CONFIG.title}`,
    description: ROZEL_CONFIG.description,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen bg-background text-text-primary antialiased selection:bg-accent selection:text-black">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
