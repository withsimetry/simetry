"use client";

import { Check, Globe } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useI18n } from "@/i18n/client";
import {
  type Locale,
  languageCookie,
  languageNames,
  localePath,
  locales,
} from "@/i18n/config";
import { actionClass } from "@/lib/action-class";

// Kept for a year, so the plain address opens in the picked language.
function remember(locale: Locale) {
  // biome-ignore lint/suspicious/noDocumentCookie: Cookie Store is not in every browser we serve.
  document.cookie = `${languageCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/** Switches language without leaving the page. `to` is its English address. */
export function LanguagePicker({ to }: { to: string }) {
  const { locale, t } = useI18n();
  return (
    <Popover>
      <PopoverTrigger
        className={actionClass({
          secondary: true,
          size: "min-h-10 rounded-full px-3 max-[420px]:px-2.5",
          className: "gap-1.5 text-sm uppercase",
        })}
        aria-label={`${t.language}: ${languageNames[locale]}`}
      >
        <Globe className="size-4 max-[365px]:hidden" aria-hidden="true" />
        {locale}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-52 gap-0 p-1.5">
        {locales.map((other) => (
          <a
            key={other}
            href={localePath(other, to)}
            hrefLang={other}
            lang={other}
            aria-current={other === locale ? "true" : undefined}
            onClick={() => remember(other)}
            onAuxClick={() => remember(other)}
            className="flex min-h-11 items-center justify-between gap-3 rounded-2xl px-3.5 text-[15px] hover:bg-surface-muted aria-[current]:text-accent-deep"
          >
            {languageNames[other]}
            {other === locale && (
              <Check className="size-4" aria-hidden="true" />
            )}
          </a>
        ))}
      </PopoverContent>
    </Popover>
  );
}
