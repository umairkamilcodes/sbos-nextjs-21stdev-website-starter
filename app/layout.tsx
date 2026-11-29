import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ChatWidget } from "@/components/site/chat-widget";
import { CHATKIT_DOMAIN_KEY } from "@/lib/chatkit-domain";
import PageBackgroundWrapper from "./components/page-background-wrapper";
import FloatingDockWrapper from "./components/floating-dock-wrapper";
import FooterWrapper from "./components/footer-wrapper";
import { Header } from "@/components/blocks/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Second Brain OS — AI Employees for Your Business",
  description: "Trained AI employees on WhatsApp, Instagram and your website — answering, booking and selling 24/7. No monthly fee, pay-as-you-go credits that never expire.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://tally.so" />
        <link rel="dns-prefetch" href="https://tally.so" />
        <Script
          src="https://cdn.platform.openai.com/deployments/chatkit/chatkit.js"
          strategy="beforeInteractive"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased relative`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange
        >
          {/* Shift the site background in app/components/page-background-wrapper.tsx;
              live gallery of variants at /page-examples */}
          <PageBackgroundWrapper />
          <div className="relative z-10">
            <Header />
            {children}
            <FooterWrapper />
          </div>
          <FloatingDockWrapper />
          {CHATKIT_DOMAIN_KEY && <ChatWidget />}
        </ThemeProvider>
        {/* SBOS analytics + conversion tracking. Requires an SBOS account with a
            registered domain — comment this out if you're using the open-source
            template without one (see README). */}
        <Script src="https://cdn.secondbrainos.com/secondbrainos.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
