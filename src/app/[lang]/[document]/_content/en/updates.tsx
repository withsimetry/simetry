import { A, card, List, P } from "../../_components/blocks";
import type { DocumentPage } from "../types";

// Only things that are done. No release date or version until there is one.
const updates = [
  {
    id: "information-pages",
    when: "December 2026",
    tag: "Website",
    title: "Clearer pages on privacy, safety and support",
    body: (
      <P>
        The <A href="/privacy">privacy notice</A>,{" "}
        <A href="/terms">community guidelines</A> and{" "}
        <A href="/support">Support</A> now describe what the app does, including
        what other members can see, what happens when you delete your account
        and where to get help in each country.
      </P>
    ),
  },
  {
    id: "campuses",
    when: "December 2026",
    tag: "Campuses",
    title: "Four countries, 40 universities on the first list",
    body: (
      <P>
        Simetry is being prepared for students in Indonesia, Singapore, Malaysia
        and Australia, with 36 universities shortlisted across them.{" "}
        <A href="/#campuses">See the list.</A> A university on the list is not
        yet open for sign-up.
      </P>
    ),
  },
  {
    id: "in-the-app",
    when: "December 2026",
    tag: "In development",
    title: "What is in the app we are building",
    body: (
      <List
        items={[
          "University email verification, and an 18+ check that does not keep your birth date.",
          "Date: profiles with photos and prompts, likes, passes and matches across universities.",
          "Chats with messages, photos and short videos.",
          "Friends plans, with group chats once a plan is locked in.",
          "Report, block and unblock, and account deletion inside the app.",
          "Plus and Prime memberships, which cannot be bought until launch.",
        ]}
      />
    ),
  },
];

export const changelog: DocumentPage = {
  title: "Updates",
  description: "What has changed as Simetry gets ready to open.",
  lead: "What has changed as Simetry gets ready to open.",
  status:
    "Simetry has not launched. Sign-ups and app downloads are not open, and there is no release date yet.",
  contents: [],
  body: (
    <ol className="m-0 grid list-none gap-4 p-0">
      {updates.map(({ id, when, tag, title, body }) => (
        <li
          key={id}
          id={id}
          className={`${card} grid grid-cols-[180px_minmax(0,1fr)] gap-6 p-10 max-[767px]:grid-cols-1 max-[767px]:gap-4 max-[767px]:p-6`}
        >
          <div className="grid content-start justify-items-start gap-2">
            <p className="text-base text-foreground-muted">{when}</p>
            <span className="rounded-full bg-accent-soft px-3 py-1 text-sm text-accent-deep">
              {tag}
            </span>
          </div>
          <div className="grid max-w-3xl content-start gap-3 text-foreground-secondary">
            <h2 className="text-[24px] leading-[1.2] text-foreground max-[767px]:text-[21px]">
              {title}
            </h2>
            {body}
          </div>
        </li>
      ))}
    </ol>
  ),
};
