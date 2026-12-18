import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TOWALINK",
  description: "TOWALINK LLC",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
