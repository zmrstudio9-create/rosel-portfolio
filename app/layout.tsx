import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { TahoeBackdrop } from "@/components/ui/TahoeBackdrop";
import { ROZEL_CONFIG, SITE_URL } from "@/data/config";
import "./globals.css";

/* Plus Jakarta Sans — geometric headings. Inter — body. JetBrains Mono — coordinates, telemetry, CLI. */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-label",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06080D" },
    { media: "(prefers-color-scheme: light)", color: "#F4F6FA" },
  ],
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

/** Applied before paint so a saved light theme never flashes the dark canvas. */
const THEME_BOOTSTRAP = `
try{
  var t = localStorage.getItem("rozel-theme") || "dark";
  var r = document.documentElement;
  r.setAttribute("data-theme", t);
  r.style.colorScheme = t;
}catch(e){}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${jakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
      </head>
      <body className="min-h-screen bg-background text-text-primary antialiased">
        <ThemeProvider>
          <TahoeBackdrop />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
