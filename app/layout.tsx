import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ALUFAR ISRAEL | מערכות אלומיניום מתקדמות",
  description:
    "פתרונות אלומיניום וחזיתות אדריכליות ברמת פרימיום."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
