import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { BackgroundSystem } from "@/components/ui/BackgroundSystem";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ryvlace Intelligence OS",
  description: "Futuristic AI Command Center for Engineering Teams",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
        <body className="antialiased min-h-screen relative text-foreground selection:bg-ryvlace-blue/30">
          <div className="scanline" />
          <BackgroundSystem />
          <main className="relative z-10">{children}</main>
        </body>
      </html>
    </ClerkProvider>
  );
}
