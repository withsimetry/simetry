import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Good Times: make time for things worth doing",
  description:
    "A simple app for you and your friends to help you do more activities in your life that you actually enjoy.",
  icons: { icon: "/good-times/favicon.svg" },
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
