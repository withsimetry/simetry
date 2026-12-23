import {
  A,
  H3,
  Highlights,
  List,
  Mail,
  Note,
  P,
  Section,
} from "../../_components/blocks";
import { lastUpdated, operator } from "../operator";
import type { DocumentPage } from "../types";

export const community: DocumentPage = {
  title: "Community guidelines",
  description:
    "The rules everyone on Simetry agrees to, what is not allowed and what happens when a rule is broken.",
  lead: "It’s cool to be kind. These are the rules for everyone on Simetry, in Date, in chats and in Friends plans.",
  status: `Last updated ${lastUpdated.en}. You accept the three promises below in the app before making a profile.`,
  top: (
    <Highlights
      items={[
        {
          title: "Be kind",
          body: "Treat people the way you want to be treated. A pass is fine; harassment is not.",
        },
        {
          title: "Be yourself",
          body: "Use your own photos and tell the truth about who you are.",
        },
        {
          title: "Speak up",
          body: "You can block or report anyone, at any time, from their profile or your chat.",
        },
      ]}
    />
  ),
  contents: [
    ["who", "Who can join"],
    ["honest", "Be yourself"],
    ["respect", "Respect and consent"],
    ["not-allowed", "What is not allowed"],
    ["privacy", "Other people’s privacy"],
    ["plans", "Friends plans"],
    ["first-meetings", "Meeting in person"],
    ["reporting", "Report and block"],
    ["enforcement", "What happens next"],
  ],
  body: (
    <>
      <Section id="who" title="Who can join">
        <List
          items={[
            "You must be 18 or older. There are no exceptions.",
            "You must be a university student and verify your own university email to use Date, Friends and chats.",
            "One person, one account. Do not lend your account or your university address to anyone.",
          ]}
        />
      </Section>

      <Section id="honest" title="Be yourself">
        <List
          items={[
            "Use your own first name, and recent photos of yourself. Make it clear which person in a photo is you.",
            "Be honest about your age, gender, university and faculty.",
            "Do not pretend to be another person, a university, its staff or Simetry.",
            "No fake, bought, shared or automated accounts.",
          ]}
        />
      </Section>

      <Section id="respect" title="Respect and consent">
        <P>
          A match means two people are open to talking. It is not permission for
          anything else.
        </P>
        <List
          items={[
            "Ask before you move the conversation somewhere else, ask for a number or suggest meeting, and accept the answer.",
            "No reply is a reply. Do not keep sending messages.",
            "Consent to anything sexual must be clear and free, and can be withdrawn at any moment.",
            "If someone unmatches or blocks you, do not look for them elsewhere, through another account or through friends.",
          ]}
        />
      </Section>

      <Section id="not-allowed" title="What is not allowed">
        <H3>Abuse and hate</H3>
        <List
          items={[
            "Harassment, bullying, stalking, threats or encouraging violence or self-harm.",
            "Insults or discrimination because of race, ethnicity, religion, nationality, gender, sexual orientation, disability or appearance.",
          ]}
        />
        <H3>Sexual content</H3>
        <List
          items={[
            "Nudity or sexually explicit photos on profiles and plan covers.",
            "Sexual photos, videos or messages sent to someone who has not asked for them.",
            "Sharing or threatening to share anyone’s intimate images, including using them to demand money or more images.",
            "Anything that sexualises or involves a person under 18. We report it to the authorities.",
          ]}
        />
        <H3>Scams and business</H3>
        <List
          items={[
            "Asking for money, gifts, loans, passwords, codes or bank details.",
            "Investment or crypto offers, paid sexual services, advertising, recruiting or promoting other accounts.",
          ]}
        />
        <H3>Illegal and harmful</H3>
        <List
          items={[
            "Anything against the law where you are, including selling drugs or weapons.",
            "Photos, words or files you have no right to use.",
            "Copying or collecting other members’ information, or trying to get around limits, blocks or safety measures.",
          ]}
        />
      </Section>

      <Section id="privacy" title="Other people’s privacy">
        <List
          items={[
            "Do not share someone’s photos, messages, contact details or whereabouts without their permission.",
            "Do not reveal that someone uses Simetry, who they like or their sexual orientation.",
            "The match picture shows both of you. Ask your match before you post it.",
          ]}
        />
      </Section>

      <Section id="plans" title="Friends plans">
        <P>Plans are for doing real things with other students.</P>
        <List
          items={[
            "Describe the plan honestly, including anything it costs.",
            "Do not use plans to sell, recruit or collect people’s details.",
            "The host decides who joins. Accept a no.",
            "Group chats follow the same rules as private chats.",
            "Turn up, or leave the plan so someone else can take your place.",
          ]}
        />
      </Section>

      <Section id="first-meetings" title="Meeting in person">
        <P>
          Simetry checks that a member could read a university email address. It
          does not check identity documents or criminal records, and a student
          badge is not a guarantee of how someone will behave. Take care.
        </P>
        <List
          items={[
            "Meet somewhere public, and tell a friend where you are going and with whom.",
            "Arrange your own way there and back.",
            "Keep your drink and your belongings with you.",
            "Do not send money, even if the reason sounds urgent.",
            "You can change your mind and leave at any time.",
          ]}
        />
        <Note>
          In danger now? Call emergency services first.{" "}
          <A href="/support#emergency">Numbers for each country are here.</A>
        </Note>
      </Section>

      <Section id="reporting" title="Report and block">
        <P>
          Open the person’s profile, your chat or the plan and tap the flag.
          Reasons are Harassment, Pretending to be someone else, Under 18,
          Inappropriate content and Something else. People are not told that you
          reported or blocked them.
        </P>
        <List
          items={[
            "Reporting tells us about a person. It does not block them.",
            "Blocking means you no longer see each other, and ends your match.",
            "A report does not attach your messages, so keep screenshots of what happened. Take them before you block or unmatch, because the chat disappears.",
            "Please report honestly. Do not use reports to get back at someone.",
          ]}
        />
      </Section>

      <Section id="enforcement" title="What happens next">
        <P>
          When a report or other evidence shows a rule was broken, we may hide
          the profile from Date or suspend the account. Serious cases can be
          reported to the police or to other authorities. We do not have to warn
          you first when others are at risk.
        </P>
        <P>
          Deleting an account and signing up again with the same university
          address does not remove blocks or a hidden profile for two years.
        </P>
        <P>
          If you think a decision about your account was wrong,{" "}
          {operator.supportEmail ? (
            <>
              write to <Mail address={operator.supportEmail} /> from your
              Simetry email address and tell us why. We will look at it again.
            </>
          ) : (
            "you can ask us to look at it again. The address for that will be published here before the app opens."
          )}{" "}
          How we handle your information is in the{" "}
          <A href="/privacy">privacy notice</A>.
        </P>
      </Section>
    </>
  ),
};
