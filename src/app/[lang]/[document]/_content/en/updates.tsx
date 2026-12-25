import { A, card, List, P, Section } from "../../_components/blocks";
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
        <A href="/community">community guidelines</A> and{" "}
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
    title: "Four countries, 36 universities on the first list",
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
  contents: [["y2026", "2026"]],
  body: (
    <Section id="y2026" title="2026">
      <ol className="m-0 grid list-none gap-4 p-0">
        {updates.map(({ id, when, tag, title, body }) => (
          <li key={id} id={id} className={`${card} grid gap-3 p-6`}>
            <p className="text-sm text-foreground-muted">
              {when} · {tag}
            </p>
            <h3 className="m-0 text-[19px] leading-snug text-foreground">
              {title}
            </h3>
            {body}
          </li>
        ))}
      </ol>
    </Section>
  ),
};
