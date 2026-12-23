"use client";

import { createContext, type ReactNode, useContext } from "react";
import { type Locale, localePath } from "./config";
import type { Dictionary } from "./dictionaries";

const Context = createContext<{ locale: Locale; t: Dictionary } | null>(null);

/** Hands client components the page's words; only that language is sent. */
export function I18nProvider({
  locale,
  t,
  children,
}: {
  locale: Locale;
  t: Dictionary;
  children: ReactNode;
}) {
  return <Context value={{ locale, t }}>{children}</Context>;
}

export function useI18n() {
  const value = useContext(Context);
  if (!value) throw new Error("useI18n needs an I18nProvider");
  return { ...value, path: (href: string) => localePath(value.locale, href) };
}
