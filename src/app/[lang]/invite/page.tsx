import type { Metadata } from "next";
import { LinkPage, linkTitle } from "@/components/common/link-page";
import { appLink } from "@/data/app-links";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/page-metadata";

// Opened from a chat, never from another page here.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { meta, shared } = await getDictionary();
  return {
    ...pageMetadata({
      locale: await getLocale(),
      path: "/invite",
      title: shared.inviteTitle,
      description: shared.inviteBody,
      imageAlt: meta.shareImageAlt,
    }),
    // The home page is the one to find by searching.
    robots: { index: false, follow: true },
  };
}

export default async function InvitePage() {
  const { shared } = await getDictionary();
  return (
    <LinkPage
      path="/invite"
      image={{
        src: "/shared/invite.webp",
        alt: shared.invitePhotoAlt,
        className: "max-[767px]:aspect-[4/3] max-[767px]:object-top",
      }}
      appLink={appLink("/discover")}
    >
      <h1 className={linkTitle}>{shared.inviteTitle}</h1>
      <p className="mt-3 mb-0 text-foreground-secondary">{shared.inviteBody}</p>
      <p className="mt-3 mb-0 text-foreground-secondary">
        {shared.inviteFriends}
      </p>
    </LinkPage>
  );
}
