import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simetry — Campus dating for university students",
  description:
    "A campus dating app concept for university students. See how shared interests can turn into a first date.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="m-0 bg-canvas font-sans text-[16px] font-medium text-foreground">
        {children}
      </body>
    </html>
  );
}
