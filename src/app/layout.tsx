import type { Metadata } from "next";
import { Noto_Serif_Bengali, Hind_Siliguri, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const notoSerifBengali = Noto_Serif_Bengali({
  variable: "--font-noto-serif-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "বোকাকাক — সত্য বলে কাক, বোকা বলে মানুষ",
  description: "রাজনীতি, সমাজ ও সংস্কৃতি নিয়ে ব্যঙ্গাত্মক লেখা ও কার্টুন।",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning style={{ colorScheme: 'light' }}>
      <body
        className={`${notoSerifBengali.variable} ${hindSiliguri.variable} ${jetbrainsMono.variable} antialiased`}
        style={{ backgroundColor: '#F2E8D2', color: '#1B1712' }}
      >
        {children}
      </body>
    </html>
  );
}
