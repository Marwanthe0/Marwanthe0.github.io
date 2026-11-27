import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { Toaster } from "sonner";
import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Marwan Ahmed - Software Engineer",
    template: "%s | Marwan Ahmed",
  },
  description:
    "Software engineer based in Dhaka, Bangladesh. Building web applications, developer tooling, and backend systems.",
  keywords: ["software engineer", "developer", "portfolio", "next.js", "react", "typescript", "go"],
  authors: [{ name: "Marwan Ahmed" }],
  creator: "Marwan Ahmed",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://marwan.dev",
    title: "Marwan Ahmed - Software Engineer",
    description: "Software engineer building web apps and distributed tools.",
    siteName: "Marwan Ahmed",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marwan Ahmed - Software Engineer",
    description: "Software engineer building web apps and distributed tools.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-zinc-200 dark:selection:bg-zinc-800">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
