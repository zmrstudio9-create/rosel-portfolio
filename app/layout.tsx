import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ROZEL_CONFIG, SITE_URL } from "@/data/config";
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
  themeColor: "#09090B",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${ROZEL_CONFIG.name} — ${ROZEL_CONFIG.roleShort}`,
    template: `%s · ${ROZEL_CONFIG.shortName}`,
  },
  description: ROZEL_CONFIG.description,
  keywords: [
    "Po Rosel",
    "Creative Technologist",
    "Graphic Designer Cambodia",
    "AI Engineering",
    "Next.js Developer",
    "MikroTik RouterOS",
    "Windows Server Active Directory",
    "Telegram Mini App",
  ],
  authors: [{ name: ROZEL_CONFIG.name, url: SITE_URL }],
  openGraph: {
    title: `${ROZEL_CONFIG.name} — ${ROZEL_CONFIG.roleShort}`,
    description: ROZEL_CONFIG.description,
    url: SITE_URL,
    siteName: "ROZEL Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/po_rosel_portrait.png",
        width: 800,
        height: 800,
        alt: `${ROZEL_CONFIG.name} — ${ROZEL_CONFIG.roleShort}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${ROZEL_CONFIG.name} — ${ROZEL_CONFIG.roleShort}`,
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
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen bg-background text-text-primary antialiased selection:bg-accent selection:text-black">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
