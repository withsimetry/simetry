import {
  type DocumentName,
  documentNames,
} from "@/app/[lang]/[document]/_content/names";
import { BrandLogo } from "@/components/common/brand-logo";
import { LanguagePicker } from "@/components/common/language-picker";
import { type Locale, localePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { actionClass } from "@/lib/action-class";

/**
 * The header of the written pages and the 404. It takes the language as a prop,
 * because the 404 has no `[lang]` to read it from. Without `current`, no tab is
 * marked and switching language goes home.
 */
export function DocumentHeader({
  locale,
  current,
}: {
  locale: Locale;
  current?: DocumentName;
}) {
  const { documents, header } = dictionaries[locale];
  return (
    <header className="px-[var(--gutter)] pt-4">
      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-y-4">
        <a
          className="flex h-10 items-center"
          href={localePath(locale, "/")}
          aria-label={documents.home}
        >
          <BrandLogo className="h-[30px] max-[420px]:h-[26px]" />
        </a>
        <nav
          aria-label={documents.navigation}
          className="absolute left-1/2 flex -translate-x-1/2 rounded-full bg-surface p-[3px] [border:var(--glass-line)] max-[767px]:static max-[767px]:order-last max-[767px]:w-full max-[767px]:translate-x-0"
        >
          {documentNames.map((name) => (
            <a
              key={name}
              href={localePath(locale, `/${name}`)}
              aria-current={name === current ? "page" : undefined}
              className="h-8 rounded-full px-3.5 text-sm leading-8 text-foreground-secondary hover:text-foreground aria-[current]:bg-surface-muted aria-[current]:text-foreground max-[767px]:flex-1 max-[767px]:px-1 max-[767px]:text-center"
            >
              {documents.pages[name]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguagePicker to={current ? `/${current}` : "/"} />
          <a
            href={localePath(locale, "/#bottom")}
            className={actionClass({ small: true })}
          >
            {header.getApp}
          </a>
        </div>
      </div>
    </header>
  );
}
