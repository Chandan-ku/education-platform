import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduSphere | College ERP",
  description: "A production-ready academic platform for students, colleges, and administrators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="antialiased">
        {children}
      </body>
    </html>
  );
}
