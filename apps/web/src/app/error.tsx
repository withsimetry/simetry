"use client";
import { Broken } from "@/components/broken";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <Broken again={reset} />;
}
