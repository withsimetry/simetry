import type { DocumentName } from "@/app/[lang]/[document]/_content/names";
import { BrandLogo } from "@/components/common/brand-logo";
import { LanguagePicker } from "@/components/common/language-picker";
import { type Locale, localePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";

/**
 * The header of the written pages and the 404. It takes the language as a prop,
 * because the 404 has no `[lang]` to read it from. Without `current`, switching
 * language goes home.
 */
export function DocumentHeader({
  locale,
  current,
}: {
  locale: Locale;
  current?: DocumentName;
}) {
  const { documents } = dictionaries[locale];
  return (
    <header className="mx-auto max-w-5xl px-[var(--gutter)] pt-6">
      <div className="flex items-center justify-between gap-4">
        <a
          className="flex h-10 items-center"
          href={localePath(locale, "/")}
          aria-label={documents.home}
        >
          <BrandLogo className="h-[30px]" />
        </a>
        <LanguagePicker to={current ? `/${current}` : "/"} />
      </div>
    </header>
  );
}
