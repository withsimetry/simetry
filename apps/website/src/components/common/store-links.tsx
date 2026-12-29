/* biome-ignore-all lint/performance/noImgElement: Google's icon file, a few kilobytes. */
import { AppleLogo } from "@/components/common/apple-logo";
import { storeLinks } from "@/data/store-links";
import { getDictionary } from "@/i18n/server";
import { actionClass } from "@/lib/action-class";

// Laid out like the stores' own badges, in the site's pill button. The logos are
// Apple's and Google's, whose rules allow them only for a released app.
export async function StoreLinks({ onAccent = false }: { onAccent?: boolean }) {
  const { store: leads } = await getDictionary();
  return (
    <ul className="m-0 flex list-none flex-wrap justify-center gap-4 p-0 max-[479px]:flex-col max-[479px]:items-center max-[479px]:gap-3">
      {storeLinks.map(({ store, name, url }) => {
        const lead = url ? leads[store] : leads.soon;
        const size =
          "h-14 w-[208px] gap-3 rounded-full text-left max-[479px]:w-[240px] max-[359px]:h-[52px]";
        const content = (
          <>
            <span className="grid size-7 shrink-0 place-items-center">
              {store === "apple" ? (
                // Apple's logo is only ever plain black or white.
                <AppleLogo
                  className={`h-[26px] ${url && !onAccent ? "text-white" : "text-black"}`}
                />
              ) : (
                <img
                  className="size-7"
                  src="/stores/google-play.png"
                  alt=""
                  draggable={false}
                />
              )}
            </span>
            <span className="flex w-[104px] flex-col">
              <span className="text-[11px] leading-[14px] opacity-80">
                {lead}
              </span>
              <span className="text-[19px] leading-[22px] tracking-[-0.01em]">
                {name}
              </span>
            </span>
          </>
        );
        return (
          <li key={store}>
            {url ? (
              <a
                className={actionClass({
                  onAccent,
                  size,
                  className: "hover:-translate-y-0.5",
                })}
                href={url}
                aria-label={`${lead} ${name}`}
              >
                {content}
              </a>
            ) : (
              // Not out yet. On the blue panel it keeps the button's look, without
              // the press feedback; elsewhere it is a flat label.
              <span
                className={
                  onAccent
                    ? actionClass({
                        onAccent,
                        size,
                        className: "cursor-default active:scale-100",
                      })
                    : `inline-flex items-center justify-center whitespace-nowrap bg-[rgb(var(--scrim-rgb)/6%)] text-foreground-secondary ${size}`
                }
              >
                {content}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
