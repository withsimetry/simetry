import { A, List, Mail, P, Section } from "../../_components/blocks";
import { lastUpdated, operator } from "../operator";
import type { DocumentPage } from "../types";

export const childSafety: DocumentPage = {
  title: "Child safety standards",
  description:
    "Simetry’s standards against child sexual abuse and exploitation, how to report it and what we do about it.",
  lead: "Simetry is for adults. We do not tolerate child sexual abuse and exploitation (CSAE) in any form.",
  status: `Last updated ${lastUpdated.en}. These standards apply to the app Simetry: Uni Dating & Friends, the web app and this website.`,
  contents: [
    ["age", "No one under 18"],
    ["banned", "What is banned"],
    ["report", "How to report"],
    ["action", "What we do"],
    ["contact", "Contact"],
  ],
  body: (
    <>
      <Section id="age" title="No one under 18">
        <P>
          Simetry is only for university students aged 18 or older. We ask for a
          birth date when an account is created, and our servers refuse anyone
          under 18. Date, Friends and chats also need a verified university
          email address.
        </P>
        <P>
          If we learn that an account belongs to someone under 18, we suspend
          it.
        </P>
      </Section>
      <Section id="banned" title="What is banned">
        <P>
          These are never allowed on Simetry, in photos, profiles, messages,
          plans or anywhere else:
        </P>
        <List
          items={[
            "Child sexual abuse material (CSAM) of any kind, including drawn, edited or computer-generated images.",
            "Anything that sexualises a person under 18.",
            "Grooming: building contact with a child for a sexual purpose.",
            "Threatening a child, or demanding sexual images, money or anything else from them.",
            "Offering, asking for or arranging sex with a child, or child trafficking.",
            "Linking to, asking for, praising or sharing such material, or explaining how to find it.",
          ]}
        />
      </Section>
      <Section id="report" title="How to report">
        <P>
          In the app, open the person’s profile, your chat or the plan and tap
          the flag. Choose “Under 18” or “Inappropriate content”. You do not
          have to leave the app, and the person is not told.
        </P>
        <P>
          You can also write to <Mail address={operator.supportEmail} />,
          whether or not you have an account. Tell us the name on the profile,
          the university and what you saw. Please do not send us the images
          themselves.
        </P>
        <P>
          If a child is in danger now, call the police first.{" "}
          <A href="/support#emergency">Numbers for each country are here.</A> In
          Australia you can also report to the eSafety Commissioner at{" "}
          <A href="https://www.esafety.gov.au/report">esafety.gov.au/report</A>.
        </P>
      </Section>
      <Section id="action" title="What we do">
        <P>
          When we find out about child sexual abuse or exploitation on Simetry,
          we:
        </P>
        <List
          items={[
            "remove the material and suspend the account;",
            "report it to the police or the responsible authority, as the law requires;",
            "keep the records the authorities need, and no longer than the law allows;",
            "follow the child safety laws of the countries where Simetry is offered.",
          ]}
        />
        <P>
          Our moderation tools do not show private messages and we do not scan
          them automatically, so your report matters. The{" "}
          <A href="/privacy#visibility">privacy notice</A> explains what we can
          see.
        </P>
      </Section>
      <Section id="contact" title="Contact">
        <P>
          Questions about these standards, from members, parents, authorities or
          app stores, go to <Mail address={operator.supportEmail} />. We reply
          within {operator.replyDays} working days.
        </P>
      </Section>
    </>
  ),
};
