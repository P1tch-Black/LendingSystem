import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});
import "./globals.css";
import { AuthProvider } from "@/components/auth/AuthContext";
import ReactQueryProvider from "@/components/providers/ReactQueryProvider";


export const metadata: Metadata = {
  title: "JFANI - Loan Management System",
  description: "Loan Management System for JFANI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en">
        <body
          className={`${inter.variable} ${robotoMono.variable} antialiased`}
        >
          <ReactQueryProvider>
            <AuthProvider>
              {children}
            </AuthProvider>
          </ReactQueryProvider>
        </body>
      </html>
  );
}
