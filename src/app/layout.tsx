import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "مُذاكر - أداتك الذكية للمذاكرة",
  description: "تطبيق ذكي يساعدك على المذاكرة والتحضير للاختبارات مع التلخيص التلقائي والبطاقات التعليمية والاختبارات",
  keywords: ["مذاكرة", "تعليم", "بطاقات تعليمية", "اختبارات", "ملخصات", "ذكاء اصطناعي"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
