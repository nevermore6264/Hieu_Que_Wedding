import type { Metadata } from "next";
import { Be_Vietnam_Pro, Cormorant_Garamond } from "next/font/google";
import { wedding } from "@/lib/wedding";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const title = `Thiệp mời lễ cưới của ${wedding.groom.name} & ${wedding.bride.name}`;
const description = `Thiệp mời lễ cưới của ${wedding.groom.name} và ${wedding.bride.name}. 17:00 chiều ngày 25 tháng 12 năm 2026, mời quý khách dự bữa cơm thân mật cùng gia đình. Lễ ăn hỏi lúc 7:00 sáng ngày 26 tháng 12 tại nhà gái. Lễ cưới lúc 14:00 cùng ngày tại nhà trai.`;
const siteUrl = wedding.siteUrl.trim().replace(/\/$/, "");

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Trung Hiếu & Nguyệt Quế",
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  alternates: siteUrl ? { canonical: "/" } : undefined,
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    locale: "vi_VN",
    type: "website",
    siteName: `${wedding.groom.shortName} & ${wedding.bride.shortName}`,
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
