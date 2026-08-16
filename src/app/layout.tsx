import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.limonruhu.com.tr"),
  title: `${site.brand.name} | ${site.brand.tagline} | ${site.brand.slogan}`,
  description: site.product.shortDesc,
  keywords: [
    "limon ruhu",
    "detaylı temizlik ilacı",
    "leke çıkarıcı",
    "halı koltuk temizleyici",
    "kireç çözücü",
    "antibakteriyel temizlik",
    "Nexa Kimya",
  ],
  openGraph: {
    title: `${site.brand.name} | ${site.brand.slogan}`,
    description: site.product.shortDesc,
    url: "https://www.limonruhu.com.tr",
    siteName: site.brand.name,
    images: [{ url: "/images/og-limonruhu.jpg", width: 1200, height: 630 }],
    locale: "tr_TR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#2ea836",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${poppins.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
