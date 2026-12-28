import { A, List, Mail, P, Section } from "../../_components/blocks";
import { lastUpdated, operator } from "../operator";
import type { DocumentPage } from "../types";

export const deleteAccount: DocumentPage = {
  title: "Delete your account",
  description:
    "How to delete your Simetry account and data, in the app or by email, and what is removed or kept.",
  lead: "How to delete your account in the app Simetry: Uni Dating & Friends, with or without the app.",
  status: `Last updated ${lastUpdated.en}. Deleting an account cannot be undone.`,
  contents: [
    ["membership", "Cancel your membership first"],
    ["in-app", "Delete it in the app"],
    ["by-email", "Delete it without the app"],
    ["removed", "What is removed"],
    ["kept", "What we keep"],
    ["some", "Delete only some data"],
  ],
  body: (
    <>
      <Section id="membership" title="Cancel your membership first">
        <P>
          Deleting your account or the app does not cancel Plus or Prime. If you
          have a membership, cancel it where you bought it: in your{" "}
          <A href="https://apps.apple.com/account/subscriptions">
            App Store subscriptions
          </A>{" "}
          or your{" "}
          <A href="https://play.google.com/store/account/subscriptions">
            Google Play subscriptions
          </A>
          .
        </P>
      </Section>
      <Section id="in-app" title="Delete it in the app">
        <List
          ordered
          items={[
            "Open Simetry and go to Profile, then Settings.",
            "Tap Delete account.",
            "Read what is removed and confirm.",
          ]}
        />
      </Section>
      <Section id="by-email" title="Delete it without the app">
        <P>
          If you cannot open the app or have removed it, ask us by email. You do
          not need to install it again.
        </P>
        <List
          ordered
          items={[
            <>
              Write to <Mail address={operator.privacyEmail} /> from the email
              address you sign in with, so that we know the account is yours.
            </>,
            "Ask us to delete your Simetry account. Do not send passwords or codes.",
            <>
              We reply within {operator.replyDays} working days and tell you
              when it is done.
            </>,
          ]}
        />
      </Section>
      <Section id="removed" title="What is removed">
        <List
          items={[
            "Your sign-in and university addresses, and the link to Google, Apple, Microsoft or LinkedIn.",
            "Your profile, photos, answers and settings.",
            "Your likes, matches, chats and the messages you sent.",
            "The plans you host and your requests to join others.",
            "The purchase records linked to your account.",
          ]}
        />
      </Section>
      <Section id="kept" title="What we keep">
        <P>
          To keep other members safe, some records stay after an account is
          deleted:
        </P>
        <List
          items={[
            "For two years: a scrambled fingerprint of your university address, blocks, the link to reports about you, whether your profile was hidden, and the staff log about your account.",
            "For up to 30 days: a copy of your first name, campus, bio and main photo, only if a report about you is still open.",
            "Without your account: what an old report was about, your old internal account number, and an Apple transaction ID if you bought on an iPhone.",
          ]}
        />
        <P>
          The <A href="/privacy#retention">privacy notice</A> has the full list.
        </P>
      </Section>
      <Section id="some" title="Delete only some data">
        <P>
          You can remove photos, answers and other parts of your profile in the
          app and keep your account. For anything you cannot remove yourself,
          write to <Mail address={operator.privacyEmail} />.
        </P>
      </Section>
    </>
  ),
};
