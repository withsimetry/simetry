import type { Metadata } from "next";
import { DesignSystemShell } from "./_components/shell";

export const metadata: Metadata = {
  title: "Design system — Simetry",
  description:
    "Foundations, components and motion behind the Simetry campus dating site.",
  // A working reference for us, not a page to find.
  robots: { index: false, follow: false },
};

export default function DesignSystemPage() {
  return <DesignSystemShell />;
}
