import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ALUFAR | Завод алюминиевых систем",
  description:
    "Производство алюминиевых архитектурных систем для фасадов, витражей и сложных объектов."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
