import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MTN — Master The News",
  description:
    "Understand the data behind US economic news and explore how markets react. Independent, open-source research for XAU/USD.",
  applicationName: "MTN — Master The News",
  openGraph: {
    title: "MTN — Master The News",
    description: "Economic data, connected. Market reactions, measured.",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f5f2"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
