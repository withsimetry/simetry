/* biome-ignore-all lint/performance/noImgElement: The pictures are already sized and encoded for the site. */
import type { ReactNode } from "react";
import { BrandLogo } from "@/components/common/brand-logo";
import { LanguagePicker } from "@/components/common/language-picker";
import { StoreLinks } from "@/components/common/store-links";
import { SiteFooter } from "@/components/layout/site-footer";
import { storeLinks } from "@/data/store-links";
import { localePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { actionClass } from "@/lib/action-class";

/**
 * The page a link sent from the app opens, for someone who may not have the
 * app: a picture, what they were sent, and how to get in.
 */
export async function LinkPage({
  path,
  image,
  appLink,
  children,
}: {
  /** The page's English address. */
  path: string;
  image: { src: string; alt: string; className?: string };
  /** Opens the same thing in an installed app. */
  appLink: string;
  children: ReactNode;
}) {
  const locale = await getLocale();
  const { documents, shared } = await getDictionary();
  const released = storeLinks.some(({ url }) => url);
  return (
    <div className="flex min-h-svh flex-col">
      <header className="px-[var(--gutter)] pt-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <a
            className="flex h-10 items-center"
            href={localePath(locale, "/")}
            aria-label={documents.home}
          >
            <BrandLogo className="h-[30px] max-[420px]:h-[26px]" />
          </a>
          <LanguagePicker to={path} />
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-[calc(1024px+2*var(--gutter))] flex-1 content-center px-[var(--gutter)] py-12 max-[767px]:content-start max-[767px]:px-4 max-[767px]:pt-4 max-[767px]:pb-10">
        <div className="grid grid-cols-2 rounded-[32px] bg-surface p-2 shadow-[0_8px_32px_rgb(var(--shadow-rgb)/6%)] max-[767px]:grid-cols-1">
          <img
            className={`h-full min-h-0 w-full rounded-[24px] object-cover max-[767px]:h-auto ${image.className ?? ""}`}
            src={image.src}
            alt={image.alt}
            draggable={false}
          />
          <div className="flex flex-col justify-center px-10 py-12 max-[991px]:px-8 max-[767px]:px-4 max-[767px]:pt-6 max-[767px]:pb-5">
            {children}
            <div className="mt-8 max-[767px]:mt-6">
              {released ? (
                <StoreLinks />
              ) : (
                <>
                  <p className="m-0">{shared.soon}</p>
                  <p className="mt-0.5 mb-5 text-[15px] leading-[22px] text-foreground-secondary">
                    {shared.soonBody}
                  </p>
                  <div className="flex flex-col gap-2.5">
                    <a
                      className={actionClass({ className: "w-full" })}
                      href={localePath(locale, "/")}
                    >
                      {shared.look}
                    </a>
                    <a
                      className={actionClass({
                        secondary: true,
                        className: "w-full",
                      })}
                      href={localePath(locale, "/#campuses")}
                    >
                      {shared.campuses}
                    </a>
                  </div>
                </>
              )}
              <p className="mt-5 mb-0 text-center text-[15px] leading-[22px] text-foreground-secondary">
                {shared.have}{" "}
                <a
                  className="text-foreground underline underline-offset-4"
                  href={appLink}
                >
                  {shared.open}
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="px-[var(--gutter)] pb-12">
        <SiteFooter />
      </div>
    </div>
  );
}

export const linkTitle =
  "m-0 text-[36px] leading-[1.12] tracking-[-0.025em] text-balance [overflow-wrap:anywhere] max-[767px]:text-[28px]";
