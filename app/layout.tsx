import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { LocaleProvider } from "./context/LocaleContext";
import SiteLayout from "./components/SiteLayout";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aoutex | Trade Global Markets With Confidence",
  description:
    "Advanced charts, fast execution, and powerful tools designed for modern traders.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className="font-figtree min-h-screen bg-[#0F1E28] text-white antialiased">
        <LocaleProvider>
          <SiteLayout>{children}</SiteLayout>
        </LocaleProvider>
      </body>
    </html>
  );
}
