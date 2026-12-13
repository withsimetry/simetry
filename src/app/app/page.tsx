import type { Metadata } from "next";
import { MobileDatingApp } from "@/app/_components/mobile-dating-app";

export const metadata: Metadata = {
  title: "Simetry — App preview",
  description: "Preview the Simetry campus dating app experience.",
};

export default function AppPreviewPage() {
  return <MobileDatingApp />;
}
