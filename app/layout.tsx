import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Great_Vibes, Pinyon_Script } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import { invite } from "@/lib/invite";
import "./globals.css";

const caps = Cinzel({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-caps" });
const body = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const monogram = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-monogram" });

export const metadata: Metadata = {
  title: `${invite.groom} & ${invite.bride} · Wedding Invitation`,
  description: `Join us on ${invite.date.month} ${invite.date.day}, ${invite.date.year}`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${caps.variable} ${body.variable} ${script.variable} ${monogram.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
