import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const openSans = Open_Sans({
  subsets: ["latin", "cyrillic"],
  variable: "--font-open-sans",
  weight: ["400", "500", "600"],
});
export const metadata: Metadata = {
  title: "Fire Horn League",
  description: "Сообщество игроков League of Legends из Таганрога и области",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={openSans.variable}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
