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
        const lead = leads[store];
        const look = actionClass({
          onAccent,
          size: "h-14 rounded-full",
          className:
            "w-[208px] gap-3 text-left max-[479px]:w-[240px] max-[359px]:h-[52px]",
        });
        const content = (
          <>
            <span className="grid size-7 shrink-0 place-items-center">
              {store === "apple" ? (
                // Apple's logo is only ever plain black or white.
                <AppleLogo
                  className={`h-[26px] ${onAccent ? "text-black" : "text-white"}`}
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
                className={`${look} hover:-translate-y-0.5`}
                href={url}
                aria-label={`${lead} ${name}`}
              >
                {content}
              </a>
            ) : (
              // No address yet: the same shape, without the press feedback.
              <span className={`${look} cursor-default active:scale-100`}>
                {content}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
