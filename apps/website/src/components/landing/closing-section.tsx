import { StoreLinks } from "@/components/common/store-links";
import { SiteFooter } from "@/components/layout/site-footer";
import { getDictionary } from "@/i18n/server";

export async function ClosingSection() {
  const { closing } = await getDictionary();
  return (
    <div
      className="px-[var(--gutter)] pt-[var(--section-space)] pb-12 text-center max-[991px]:pb-28 max-[767px]:pb-26"
      id="bottom"
    >
      {/* The blue grain panel of the app's match card. */}
      <section className="mx-auto mb-14 max-w-7xl rounded-[32px] px-10 py-24 text-foreground-on-dark [background:url(/brand/grain.png)_0_0/128px,linear-gradient(150deg,rgb(var(--glow-rgb))_-80%,var(--color-accent)_35%,var(--color-accent-deep)_100%)] max-[767px]:mb-10 max-[767px]:px-6 max-[767px]:py-14">
        <h2 className="mx-auto max-w-3xl text-balance">{closing.title}</h2>
        <p className="mx-auto mt-6 mb-8 max-w-[640px] text-balance max-[767px]:mt-3">
          {closing.body}
        </p>
        <StoreLinks onAccent />
      </section>
      <SiteFooter />
    </div>
  );
}
