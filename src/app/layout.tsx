import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WanderLog — Travel Itinerary Tracker",
  description: "Theo dõi hành trình du lịch của bạn: chuyến bay, nơi ở, lịch trình và bản đồ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
