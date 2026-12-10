import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "NaiSell Hub - Premium Second-Hand Marketplace",
  description:
    "NaiSell Hub is a premium editorial second-hand marketplace offering verified trust and sustainable circular living.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${playfairDisplay.variable} ${inter.variable} antialiased`}
      >
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
        {children}
      </body>
    </html>
  );
}
