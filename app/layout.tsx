import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "resell.hub",
  description: "Buy and sell pre-loved items on resell.hub",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
