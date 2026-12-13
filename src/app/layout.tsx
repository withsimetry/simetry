import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simetry — Kenalan dekat kampus",
  description:
    "Temukan teman kencan satu kampus lewat minat yang sama. Buat koneksi baru bersama Simetry.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body className="m-0 bg-canvas font-sans text-[16px] font-medium text-foreground">
        {children}
      </body>
    </html>
  );
}
