import type { Metadata } from "next";
import { DesignSystemShell } from "./_components/shell";

export const metadata: Metadata = {
  title: "Design system — Simetry",
  description:
    "Foundations, components and motion behind the Simetry campus dating site.",
};

export default function DesignSystemPage() {
  return <DesignSystemShell />;
}
