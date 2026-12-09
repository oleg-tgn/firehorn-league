import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./admin-theme.css";

const openSans = Open_Sans({
  subsets: ["latin", "cyrillic"],
  variable: "--font-open-sans",
  weight: ["400", "500", "600"],
});

// robots.txt only stops crawling; this keeps the admin out of search results
// even if a link to it turns up somewhere. next.config.ts also sends it as a
// header, which covers redirects and non-HTML responses.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={openSans.variable}>
      <body>{children}</body>
    </html>
  );
}
