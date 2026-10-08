import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";
import { SoundProvider } from "@/context/SoundContext";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "MAHATVAKAJU — Creative Digital Studio",
  description: "Motion, visual design, technology and experimental storytelling.",
  icons: {
    icon: "/favicon.ico",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${grotesk.variable} antialiased bg-black text-white min-h-screen selection:bg-white selection:text-black`}>
        <SoundProvider>
          <SmoothScroll>
            <CustomCursor />
            <Navigation />
            {children}
          </SmoothScroll>
        </SoundProvider>
      </body>
    </html>
  );
}
