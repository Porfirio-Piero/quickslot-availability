import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "QuickSlot — Meeting Availability Generator",
  description: "Quickly generate professional meeting availability responses. Enter your slots, pick a template, copy and paste.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}