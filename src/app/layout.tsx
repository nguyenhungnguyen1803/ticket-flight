import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "SkyFlight | Đặt Vé Máy Bay Giá Rẻ - Hàng Nghìn Chuyến Bay",
  description:
    "Đặt vé máy bay giá rẻ nhất, so sánh hơn 20 hãng hàng không nội địa và quốc tế. Vietnam Airlines, VietJet Air, Bamboo Airways và nhiều hãng khác.",
  keywords: "vé máy bay, đặt vé máy bay, vé máy bay giá rẻ, vietnam airlines, vietjet",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}
