import {
  A,
  Highlights,
  List,
  Mail,
  P,
  Section,
} from "../../_components/blocks";
import { lastUpdated, operator } from "../operator";
import type { DocumentPage } from "../types";

export const terms: DocumentPage = {
  title: "Terms of service",
  description:
    "The agreement for using Simetry: who can join, your content, memberships, safety and ending your account.",
  lead: "The agreement between you and Simetry when you use the app and this website.",
  status: `Last updated ${lastUpdated.en}. Simetry has not launched yet; these terms take effect when the app opens.`,
  top: (
    <Highlights
      items={[
        {
          title: "18 and over, students only",
          body: "You need your own university email to use Date, Friends and chats.",
        },
        {
          title: "Memberships renew on their own",
          body: "Cancel in your App Store subscription settings. Deleting your account does not cancel a membership.",
        },
        {
          title: "Meet with care",
          body: "We do not check identity documents or criminal records.",
        },
        {
          title: "Leave at any time",
          body: "You can delete your account in the app.",
        },
      ]}
    />
  ),
  contents: [
    ["about", "About these terms"],
    ["join", "Who can use Simetry"],
    ["account", "Your account"],
    ["content", "Your content"],
    ["rules", "Rules"],
    ["safety", "Safety"],
    ["plans", "Friends plans"],
    ["memberships", "Plus and Prime"],
    ["ending", "Ending your account"],
    ["service", "The service"],
    ["liability", "What we are responsible for"],
    ["apple", "The app from Apple"],
    ["changes", "Changes and contact"],
  ],
  body: (
    <>
      <Section id="about" title="About these terms">
        <P>
          These terms apply to the Simetry mobile app and this website. “We”
          means the operator of Simetry. By creating an account or using
          Simetry, you agree to these terms and to the{" "}
          <A href="/community">community guidelines</A>. If you do not agree, do
          not use Simetry. How we handle your information is in the{" "}
          <A href="/privacy">privacy notice</A>.
        </P>
      </Section>

      <Section id="join" title="Who can use Simetry">
        <List
          items={[
            "You must be 18 or older.",
            "To use Date, Friends and chats you must be a university student and verify your own university email.",
            "One person, one account.",
            "If we have suspended your account, do not make another one.",
          ]}
        />
      </Section>

      <Section id="account" title="Your account">
        <P>
          You sign in with a code sent to your email, or with Google, Apple,
          Microsoft or LinkedIn. Keep that email or account to yourself. You are
          responsible for what is done with your Simetry account. Tell us if you
          think someone else is using it.
        </P>
        <P>What you tell us about yourself must be true and up to date.</P>
      </Section>

      <Section id="content" title="Your content">
        <P>
          Your photos, words, plans and messages remain yours. You give us a
          non-exclusive, free permission to store, copy, resize and show them to
          the people your settings and choices allow, only to run and protect
          Simetry.
        </P>
        <P>
          That permission ends when the content or your account is deleted,
          except for what other people have already saved and the records the{" "}
          <A href="/privacy#retention">privacy notice</A> says we keep.
        </P>
        <P>
          Post only what you have the right to use. We may hide or remove
          content that breaks these terms or the law. Before profile or plan
          content is published, an external moderation provider checks the text
          and relevant photos. Private chats are not automatically scanned by
          this check. See the <A href="/privacy#moderation">privacy notice</A>
          for details.
        </P>
      </Section>

      <Section id="rules" title="Rules">
        <P>
          Follow the <A href="/community">community guidelines</A>; they are
          part of these terms. You also must not:
        </P>
        <List
          items={[
            "copy, scrape or collect members’ information or content;",
            "use bots, scripts or other automation;",
            "get around limits, blocks or security;",
            "take the app or the service apart, except where the law allows it;",
            "use Simetry to sell or advertise anything.",
          ]}
        />
      </Section>

      <Section id="safety" title="Safety">
        <P>
          We check that a member can read a university email address, and that
          the birth date they give makes them 18 or older. We do not check
          identity documents or criminal records, and we do not guarantee how
          anyone will behave.
        </P>
        <P>
          You decide who you talk to and meet, and you are responsible for your
          own safety and conduct. Simetry is not an emergency service.{" "}
          <A href="/support#emergency">Emergency numbers are in Support.</A>
        </P>
      </Section>

      <Section id="plans" title="Friends plans">
        <P>
          Plans are made and run by members, not by us. We do not organise,
          supervise or insure them, and we do not take or hold money for them.
          The host decides who joins. Any cost of an activity is between the
          people taking part.
        </P>
      </Section>

      <Section id="memberships" title="Plus and Prime">
        <P>
          Simetry is free to use within daily and other limits. Plus and Prime
          are optional paid memberships that add features; see{" "}
          <A href="/support#membership">what each one includes</A>. Memberships
          cannot be bought until launch.
        </P>
        <List
          items={[
            "Memberships are sold for one month or three months through Apple’s App Store. The price and length are shown before you buy.",
            "A membership renews automatically at the same price and length until you cancel. Cancel in your App Store subscription settings, at least 24 hours before the current period ends.",
            "Deleting the app or your account does not cancel a membership, and neither does a suspension.",
            "Apple takes the payment and handles refunds, under its own terms. This does not limit any rights you have under consumer law.",
            "Features and limits may change. If a change takes away something important that you have paid for, we tell you in advance.",
          ]}
        />
      </Section>

      <Section id="ending" title="Ending your account">
        <P>
          You can delete your account at any time in Profile, Settings, Delete
          account. The{" "}
          <A href="/privacy#retention">privacy notice says what is removed</A>{" "}
          and what is kept.
        </P>
        <P>
          We may hide your profile or suspend your account if you break these
          terms or the law, or put others at risk. We do not have to warn you
          first when others are at risk. If you think we got it wrong, write to{" "}
          <Mail address={operator.supportEmail} />.
        </P>
      </Section>

      <Section id="service" title="The service">
        <P>
          We may add, change or remove features, or close Simetry. If we close
          it, we tell you in advance where we can.
        </P>
        <P>
          We work to keep Simetry running and safe, but we do not promise that
          it will always be available or free of errors, or that you will get
          likes, matches or places in plans.
        </P>
      </Section>

      <Section id="liability" title="What we are responsible for">
        <P>
          As far as the law allows, we are not responsible for what members do,
          online or in person, or for loss that was not a reasonably foreseeable
          result of us breaking these terms or failing to take reasonable care.
        </P>
        <P>
          Nothing in these terms limits liability that the law does not allow to
          be limited, such as for fraud or for death or personal injury caused
          by negligence. Nothing takes away rights you have under the law of the
          country you live in, including consumer law, or your right to take a
          complaint to a court, tribunal or regulator there.
        </P>
      </Section>

      <Section id="apple" title="The app from Apple">
        <P>
          The app for iPhone is licensed to you under{" "}
          <A href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
            Apple’s standard licence agreement
          </A>
          . Apple is not a party to these terms and is not responsible for the
          Simetry service.
        </P>
      </Section>

      <Section id="changes" title="Changes and contact">
        <P>
          When we change these terms we update the date above. If a change is
          important, we tell you by email or in the app before it applies. If
          you do not agree, stop using Simetry, cancel any membership and delete
          your account.
        </P>
        <P>
          Questions or complaints: <Mail address={operator.supportEmail} />. For
          anything else: <Mail address={operator.generalEmail} />. Please write
          to us first, so we can try to put things right.
        </P>
      </Section>
    </>
  ),
};
