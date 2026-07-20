import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MY DESHAL APP - منصة إدارة الأعمال السحابية",
  description: "منصة سحابية متكاملة لإدارة الأعمال، المالية، وعلاقات العملاء بالسوق العماني.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`dark ${tajawal.variable}`}>
      <body className={`${tajawal.className} font-tajawal antialiased selection:bg-deshal-primary-500 selection:text-white bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
