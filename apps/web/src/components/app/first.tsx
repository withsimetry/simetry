"use client";
import type { ReactNode } from "react";
import { SWRConfig, unstable_serialize } from "swr";
import type { First } from "@/lib/first";
import { FirstPhoto } from "../photo";

/** Hands what the server already read to the screens that would ask for it. */
export function Ready({
  first,
  photo,
  children,
}: {
  first: First;
  photo?: string;
  children: ReactNode;
}) {
  return (
    <SWRConfig
      value={{
        fallback: Object.fromEntries(
          first.map(([key, data]) => [unstable_serialize(key), data]),
        ),
      }}
    >
      <FirstPhoto.Provider value={photo}>{children}</FirstPhoto.Provider>
    </SWRConfig>
  );
}
