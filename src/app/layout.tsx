import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/authContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VO Force ProBill - Africa's First Voice Actors Invoicing Platform",
  description:
    "Professional invoicing and profit/loss management for voice actors in Africa",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className + " bg-probill-dark text-white"}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
