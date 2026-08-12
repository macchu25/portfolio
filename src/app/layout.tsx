import type { Metadata } from "next";
import { Be_Vietnam_Pro, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mac Nhu Huu — Fullstack Developer • Game Dev • AI Services Portfolio",
  description: "Official Portfolio of Mac Nhu Huu — Fullstack Software Engineer, Game Developer, and Enterprise AI Services Specialist.",
  keywords: ["Mac Nhu Huu", "Mạc Như Hữu", "Fullstack Developer", "Game Dev", "AI Services", "Next.js Portfolio", "Unity", "Unreal Engine", "LLM Integration"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${beVietnam.variable} ${jakarta.variable} ${caveat.variable} dark h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#09090b] text-[#f4f4f5] font-sans selection:bg-[#ff1e27] selection:text-white">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
