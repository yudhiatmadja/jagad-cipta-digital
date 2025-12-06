import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

// ✅ Metadata tanpa viewport
export const metadata: Metadata = {
  title: "Jagad Cipta Digital| Weaving Digital Realities",
  description: "Creating innovative digital solutions",
};

// ✅ Viewport terpisah
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" data-theme="cosmos">
      <body className={`${inter.className} overflow-x-hidden antialiased`}>
        {children}
      </body>
    </html>
  );
}