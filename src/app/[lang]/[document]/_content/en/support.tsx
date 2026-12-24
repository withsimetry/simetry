import {
  A,
  card,
  List,
  Mail,
  P,
  Questions,
  Section,
  Table,
} from "../../_components/blocks";
import { lastUpdated, operator } from "../operator";
import type { DocumentPage } from "../types";

const emergency = [
  {
    country: "Indonesia",
    lines: [
      ["Emergency", "112"],
      ["Police", "110"],
      ["SAPA, violence against women and children", "129"],
    ],
  },
  {
    country: "Singapore",
    lines: [
      ["Police", "999"],
      ["Police by SMS, if you cannot talk", "70999"],
      ["Anti-violence and sexual harassment", "1800 777 0000"],
    ],
  },
  {
    country: "Malaysia",
    lines: [
      ["Emergency", "999"],
      ["Talian Kasih", "15999"],
      ["Talian Kasih on WhatsApp", "019 261 5999"],
    ],
  },
  {
    country: "Australia",
    lines: [
      ["Emergency", "000"],
      ["1800RESPECT", "1800 737 732"],
      ["1800RESPECT by text", "0458 737 732"],
    ],
  },
];

export const support: DocumentPage = {
  title: "Support",
  description:
    "Help with signing in, your profile, matches, plans, memberships, your account and staying safe.",
  lead: "Help with your account, and what to do if something or someone makes you feel unsafe.",
  status: `Last updated ${lastUpdated.en}. Simetry has not launched yet, so you cannot sign up or download it today.`,
  top: (
    <section
      id="emergency"
      aria-labelledby="emergency-title"
      className={`${card} scroll-mt-8 p-6`}
    >
      <h2
        id="emergency-title"
        className="mb-2 text-[22px] leading-[1.2] max-[767px]:text-[20px]"
      >
        In immediate danger? Call for help first
      </h2>
      <P>
        Simetry is not an emergency service and cannot send anyone to you. These
        numbers are run by others.
      </P>
      <ul className="m-0 mt-6 grid list-none grid-cols-2 gap-6 p-0 max-[767px]:grid-cols-1">
        {emergency.map(({ country, lines }) => (
          <li key={country} className="border-t border-divider pt-4">
            <h3 className="m-0 mb-3 text-base">{country}</h3>
            <dl className="m-0 grid gap-3">
              {lines.map(([name, number]) => (
                <div key={name}>
                  <dt className="text-sm text-foreground-muted">{name}</dt>
                  <dd className="m-0 text-[20px] leading-tight">
                    {/* A tap calls, except for the SMS and chat numbers. */}
                    {/(SMS|text|WhatsApp)/.test(name) ? (
                      number
                    ) : (
                      <a href={`tel:${number.replaceAll(" ", "")}`}>{number}</a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  ),
  contents: [
    ["unsafe", "Feeling unsafe"],
    ["sign-in", "Signing in"],
    ["profile", "Profile and visibility"],
    ["matching", "Likes, matches and chats"],
    ["friends", "Friends plans"],
    ["membership", "Plus and Prime"],
    ["account", "Account and data"],
    ["contact", "Contact us"],
  ],
  body: (
    <>
      <Section id="unsafe" title="Feeling unsafe with someone">
        <List
          ordered
          items={[
            "If you are in danger, call one of the numbers above.",
            "Take screenshots of the profile and the chat. Do this first: blocking or unmatching removes the chat from your phone.",
            "Report them: open their profile, your chat or the plan, tap the flag and choose a reason.",
            "Block them from the same place, so you no longer see each other.",
            "Tell someone you trust. Your university may also have a counselling or student safety service.",
          ]}
        />
        <Questions
          items={[
            {
              question: "Someone is asking me for money",
              answer: (
                <P>
                  Do not send any, including for emergencies, tickets or
                  investments. If you already have, contact your bank or payment
                  service at once, report it to the police, and report the
                  account in Simetry.
                </P>
              ),
            },
            {
              question: "Someone is threatening to share my photos",
              answer: (
                <P>
                  Do not pay and do not send more. Stop replying, keep the
                  evidence, report the account and contact the police. In
                  Australia, the eSafety Commissioner can also help get images
                  removed at{" "}
                  <A href="https://www.esafety.gov.au/report">
                    esafety.gov.au/report
                  </A>
                  .
                </P>
              ),
            },
            {
              question: "Something happened when we met",
              answer: (
                <P>
                  It is not your fault. Get to a safe place and call for help.
                  After a sexual assault, try to see a doctor or the police
                  before washing or changing clothes if you can, though you can
                  still seek help at any time later. Then report the person to
                  us when you feel able.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="sign-in" title="Signing in and verification">
        <Questions
          items={[
            {
              question: "My code did not arrive",
              answer: (
                <P>
                  Check the address and your spam folder. You can ask for a new
                  code after 60 seconds. There is a limit on codes per day, so
                  if you have asked many times, try again tomorrow.
                </P>
              ),
            },
            {
              question: "My code is not accepted",
              answer: (
                <P>
                  A code works for 10 minutes and allows five tries. Ask for a
                  new one and use the latest email.
                </P>
              ),
            },
            {
              question: "Can I use a personal email?",
              answer: (
                <P>
                  Yes, to sign in. Date, Friends and chats open only after you
                  verify a university email. Signing in with your university
                  email verifies it at once.
                </P>
              ),
            },
            {
              question: "My university is not on the list",
              answer: (
                <P>
                  On the campus verification screen, request your university. We
                  ask only for its name and email domain.
                </P>
              ),
            },
            {
              question: "Why am I asked to sign in again?",
              answer: (
                <P>
                  A sign-in lasts seven days. After that we send a new code.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="profile" title="Profile and visibility">
        <Questions
          items={[
            {
              question: "Why can nobody see my profile?",
              answer: (
                <List
                  items={[
                    "Profile setup needs to be finished, with at least one photo.",
                    "“Enable Dating” and “Show me in People” need to be on in Settings.",
                    "Incognito shows you only to people you have liked.",
                    "A moderator may have hidden the profile. Contact us if you think that is a mistake.",
                  ]}
                />
              ),
            },
            {
              question: "How do I pause dating?",
              answer: (
                <P>
                  Open Profile, then Settings, and turn off “Show me in People”.
                  Your matches stay and can still see you.
                </P>
              ),
            },
            {
              question: "Who sees my religion and political views?",
              answer: (
                <P>
                  Only you. See the{" "}
                  <A href="/privacy#visibility">privacy notice</A> for what
                  others can see.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="matching" title="Likes, matches and chats">
        <Questions
          items={[
            {
              question: "How many likes do I get?",
              answer: (
                <P>
                  Free members get 10 a day, renewed at midnight Jakarta time
                  (UTC+7). Passing is not limited. Plus and Prime have unlimited
                  likes.
                </P>
              ),
            },
            {
              question: "Why do I see students from other universities?",
              answer: (
                <P>
                  Date includes compatible students at any university on
                  Simetry, not only your own.
                </P>
              ),
            },
            {
              question: "What is the difference between unmatch and block?",
              answer: (
                <P>
                  Unmatching removes the chat for both of you. Blocking also
                  stops you seeing each other anywhere on Simetry. Neither
                  person is told.
                </P>
              ),
            },
            {
              question: "Can I undo a block?",
              answer: (
                <P>
                  Yes, under Settings, Blocked people. An ended match does not
                  come back.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="friends" title="Friends plans">
        <Questions
          items={[
            {
              question: "How many plans and requests can I have?",
              answer: (
                <P>
                  Free members can have 2 plans open at once, Plus and Prime 10.
                  You can ask to join up to 10 plans a day.
                </P>
              ),
            },
            {
              question: "How do I leave a plan or remove someone?",
              answer: (
                <P>
                  Open the plan. Members can leave or withdraw a request, and
                  the host can remove someone.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="membership" title="Plus and Prime">
        <Table
          columns={["Plan", "What it adds"]}
          rows={[
            [
              "Plus",
              "Unlimited likes, more filters, see who liked you, rewind your last pass, up to 10 open plans.",
            ],
            [
              "Prime",
              "Everything in Plus, photo insights, likes and join requests shown first, and Incognito.",
            ],
          ]}
        />
        <Questions
          items={[
            {
              question: "How do renewal and cancelling work?",
              answer: (
                <P>
                  A membership renews automatically until you cancel it in your
                  App Store subscription settings. The price and length are
                  shown before you buy.
                </P>
              ),
            },
            {
              question: "My purchase is not showing",
              answer: (
                <P>
                  Open the membership screen and tap “Restore purchases”. If it
                  still does not appear, contact us with the date of purchase.
                  Never send card details.
                </P>
              ),
            },
            {
              question: "Can I get a refund?",
              answer: (
                <P>
                  Payments are handled by Apple, so ask Apple at{" "}
                  <A href="https://reportaproblem.apple.com">
                    reportaproblem.apple.com
                  </A>
                  . This does not limit any rights you have under consumer law.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="account" title="Account and data">
        <Questions
          items={[
            {
              id: "delete",
              question: "How do I delete my account?",
              answer: (
                <>
                  <P>
                    Cancel any Plus or Prime subscription in your App Store
                    settings first. Deleting your account does not cancel it.
                    Then open Profile, Settings, Delete account.
                  </P>
                  <P>
                    Your profile, photos, matches and messages are removed for
                    good. Some safety records stay for two years.{" "}
                    <A href="/privacy#retention">See what stays.</A>
                  </P>
                </>
              ),
            },
            {
              question: "I cannot open the app. Can you delete it for me?",
              answer: (
                <P>
                  Yes.{" "}
                  {operator.privacyEmail ? (
                    <>
                      Write to <Mail address={operator.privacyEmail} /> from
                      your Simetry email address and ask us to delete your
                      account.
                    </>
                  ) : (
                    "The address for this request will be published here before the app opens. Write from your Simetry email address."
                  )}
                </P>
              ),
            },
            {
              question: "How do I get a copy of my data, or correct it?",
              answer: (
                <P>
                  Edit most things in the app. For a copy or anything else,{" "}
                  {operator.privacyEmail ? (
                    <>
                      write to <Mail address={operator.privacyEmail} />.
                    </>
                  ) : (
                    "an address will be published here before the app opens."
                  )}{" "}
                  See <A href="/privacy#rights">your rights</A>.
                </P>
              ),
            },
          ]}
        />
      </Section>

      <Section id="contact" title="Contact us">
        <P>
          {operator.supportEmail ? (
            <>
              Write to <Mail address={operator.supportEmail} />.
              {operator.replyDays > 0 &&
                ` We reply within ${operator.replyDays} working days.`}{" "}
              Tell us the email you sign in with, your phone model and what
              happened.
            </>
          ) : (
            "Our support email address will be published here before the app opens."
          )}{" "}
          Never send codes, passwords or card details.
        </P>
        {operator.generalEmail && (
          <P>
            For anything else, write to <Mail address={operator.generalEmail} />
            .
          </P>
        )}
        <P>
          To report a member, use the flag in the app: it tells us exactly which
          account you mean. See the <A href="/terms">community guidelines</A>.
        </P>
      </Section>
    </>
  ),
};
