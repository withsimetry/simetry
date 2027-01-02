import { waitlistOpen } from "@/data/waitlist";
import {
  A,
  H3,
  Highlights,
  List,
  Mail,
  Note,
  P,
  Section,
  Table,
} from "../../_components/blocks";
import { operator, privacyUpdated } from "../operator";
import type { DocumentPage } from "../types";

export const privacy: DocumentPage = {
  title: "Privacy notice",
  description:
    "What Simetry collects, who can see it, how long it is kept and the choices you have.",
  lead: "A dating app holds personal things about you. This notice says what Simetry collects, who can see it, how long we keep it and what you can do about it.",
  status: `Last updated ${privacyUpdated.en}. Simetry has not launched yet; this notice takes effect when the app opens. For Simetry Talk it applies now.`,
  top: (
    <Highlights
      items={[
        {
          title: "Your email stays private",
          body: "Other members never see your sign-in address or your university address.",
        },
        {
          title: "Your birth date is not kept",
          body: "We use it once to check that you are 18 or older, then discard it.",
        },
        {
          title: "No ads or sale of your data",
          body: "We use activity in the app to personalise suggestions, calculate Prime statistics and count how Simetry is used. Google’s sign-in software also declares analytics use.",
        },
        {
          title: "Some answers are only yours",
          body: "Religion, political views and who you want to meet are never shown on your profile.",
        },
        {
          title: "Chats are not end-to-end encrypted",
          body: "Messages travel over an encrypted connection and are stored on our servers.",
        },
        {
          title: "You can delete everything",
          body: (
            <>
              Delete your account in the app. A few safety records stay for two
              years. <A href="#retention">See what stays.</A>
            </>
          ),
        },
      ]}
    />
  ),
  contents: [
    ["who", "Who we are"],
    ["collect", "What we collect"],
    ["sensitive", "Sensitive information"],
    ["use", "Why we use it"],
    ["visibility", "Who can see it"],
    ["moderation", "Reports and moderation"],
    ["sharing", "Who else receives it"],
    ["transfers", "Where it is stored"],
    ["retention", "How long we keep it"],
    ["rights", "Your choices and rights"],
    ["countries", "Your country"],
    ["security", "Security"],
    ["age", "Age"],
    ["website", "This website"],
    ["changes", "Changes and contact"],
  ],
  body: (
    <>
      <Section id="who" title="Who we are">
        <P>
          Simetry is a dating app for university students in Indonesia,
          Singapore, Malaysia and Australia. “We” means the operator of Simetry.{" "}
          We decide how your personal information is used and are responsible
          for it.
        </P>
        <P>
          This notice covers the Simetry mobile app, the Simetry web app,
          Simetry Talk and this website. For privacy questions, write to{" "}
          <Mail address={operator.privacyEmail} />.
        </P>
      </Section>

      <Section id="collect" title="What we collect">
        <H3>What you give us</H3>
        <Table
          columns={["Information", "What it includes"]}
          rows={[
            [
              "Sign-in",
              "Your email address and, if you set a password, a salted hash of it. For Google, Apple, Microsoft or LinkedIn sign-in, we use the provider’s account ID and any shared email address. We may suggest a first name from the name provided. For Apple, we also keep an encrypted token, only so that we can disconnect Simetry from your Apple Account when you delete your account. We record your acceptance of the community guidelines.",
            ],
            [
              "Student verification",
              "Your university email address, which tells us your university.",
            ],
            [
              "Age check",
              "Your birth date, checked when you create an account. We do not store the date.",
            ],
            [
              "Profile",
              "First name, photos, gender, faculty, what you are looking for, bio, prompt answers, interests, causes, qualities, languages, height, work, education, hometown, exercise, drinking, smoking, family plans, children and star sign. Many of these are optional.",
            ],
            [
              "Private answers",
              "Who you want to meet, whether you use Date, your religion and your political views.",
            ],
            [
              "Chats",
              "Messages, photos and videos you send, your replies and reactions, and how far you have read a conversation.",
            ],
            [
              "Friends plans",
              "The title, details, place you type, date, cover photo and audience of a plan, and requests to join with their notes.",
            ],
            [
              "University requests",
              "If your university is missing, its name and email domain (the part after the @). If you ask on this website to be told when it is added, your email address, that domain and the language you were reading in.",
            ],
          ]}
        />
        <H3>What is created as you use Simetry</H3>
        <Table
          columns={["Information", "What it includes"]}
          rows={[
            [
              "Activity",
              "Likes, passes, matches, which of your photos was first when someone decided, your filters and visibility settings.",
            ],
            [
              "Messages from Simetry",
              "What we wrote to you in the app, how far you read, your replies and whether you stopped these messages.",
            ],
            [
              "Safety",
              "People you block, reports you make and reports about you, and what our staff did with your account or profile.",
            ],
            [
              "Membership",
              "For Plus and Prime, we use App Store transaction and original transaction IDs or the Google Play purchase token, product, price, currency, purchase and expiry dates, and subscription status to verify access, help you with a purchase and see what members buy. We also record a free membership our staff give you. Apple or Google handles payment. On Android we give Google Play a random code for your account, so that a purchase reaches the right one. We do not receive your card details.",
            ],
            [
              "Technical",
              "Sign-in sessions, when you signed up, verified your university and finished your profile, and your network (IP) address while we use it to limit repeated requests. The web server in front of our system may also keep ordinary access logs, with your network address and the address of each request. Our application logs do not record message content, email addresses or what you send in a request.",
            ],
            [
              "Simetry Talk",
              "When you signed in, when you looked for someone, who you had a conversation with, when, for how long and whether it was video or a chat. Also which evenings you said you would come. We do not record what you say, write or show.",
            ],
          ]}
        />
        <P>
          The app accesses the photos and videos you select. It does not ask for
          device location, contacts, camera or microphone permissions.
        </P>
        <H3>Notifications</H3>
        <P>
          The Android app does not send notifications yet. On iOS, with your
          permission, we can send alerts about matches, likes, messages and
          Friends plans, and about promos and news if you agree to those,
          through Apple Push Notification service (APNs). We link the APNs
          token, a random device ID, a hash of your session token, platform,
          language and alert settings to your account.
        </P>
        <P>
          Apple receives the device token, the alert, the event type and
          relevant match, plan or message IDs. A message alert shows the
          sender’s name, the plan’s title for a group chat and the start of the
          message, or that it is a photo or video. In the newest app version you
          can turn this off under Settings → Notifications, and the alert then
          only says there is a new message. A match alert may name the person
          you matched with, unless you turned message previews off. An alert
          that someone liked you names nobody, and you can turn it off in the
          same place. Promos and news are sent only if you say yes in the app,
          at most once a day, and you can turn them off in the same place. You
          can turn off all alerts in iOS Settings under Notifications → Simetry.
        </P>
        <P>
          We remove location and device details from photos you upload. For
          videos we remove the usual location and device fields, but some data
          recorded inside the video itself may remain.
        </P>
      </Section>

      <Section id="sensitive" title="Sensitive information">
        <P>
          Some of what you tell us is especially sensitive. Your gender together
          with who you want to meet can reveal your sexual orientation. Religion
          and political views are protected by law in several of the countries
          we serve. Some profile answers, such as the causes you care about, can
          also say something about your beliefs.
        </P>
        <P>
          We receive this only because you choose your answers in the app, and
          we rely on your consent to hold it. For religion and political views
          you can pick “Prefer not to say”. Those two answers are visible only
          to you, and are not used for matching or filters.
        </P>
        <P>
          You can change your answers at any time in your profile, or withdraw
          your consent by writing to us or deleting your account. Without your
          gender and who you want to meet, we cannot offer Date.
        </P>
      </Section>

      <Section id="use" title="Why we use it">
        <Table
          columns={["Purpose", "Information used", "Legal basis"]}
          rows={[
            [
              "Run your account",
              "Sign-in, student verification, age check",
              "Providing the service you asked for; the legal duty to keep under-18s out",
            ],
            [
              "Dating, chats and plans",
              "Profile, private answers, activity, chats, plans",
              "Providing the service you asked for; your consent for sensitive information",
            ],
            [
              "Keep members safe",
              "Reports, blocks, request limits, moderation decisions",
              "Our and other members’ legitimate interest in safety, and legal duties",
            ],
            [
              "Memberships",
              "Purchase records and free memberships",
              "Providing what you bought; legal duties",
            ],
            [
              "Understand how Simetry is doing",
              "Universities, purchases, and the dates and times of sign-ups, profiles, likes, matches, plans, messages and conversations in Simetry Talk, but never what is said",
              "Our legitimate interest in running and improving Simetry",
            ],

            [
              "Tell you about Simetry",
              "Your university, language, and what changed on your account or report",
              "Providing the service you asked for; our legitimate interest in keeping you informed. You can stop these messages",
            ],
            [
              "Open new universities",
              "University requests, from the app or this website",
              "Your consent when you send the request",
            ],
            [
              "Answer you and the law",
              "Whatever your request or a lawful order concerns",
              "Legal duties",
            ],
          ]}
        />
        <P>
          We do not use your information for advertising, and we do not make
          automated decisions about you that have legal or similarly serious
          effects.
        </P>
        <H3>Analytics in the app</H3>
        <P>
          We use preferences and activity to suggest profiles. For Prime
          statistics, we count likes, passes and matches linked to accounts. We
          use your time zone offset to group likes by day over 14 days. We show
          results for a main photo after at least 20 decisions. We count likes
          and passes by photo ID without analysing the image itself for these
          statistics.
        </P>
        <P>
          We also count how many people join, finish a profile, match, chat and
          buy a membership, in total and per university. A separate statistics
          database holds what these counts need: internal account numbers,
          universities, dates and times, and the plan, price, currency and
          refund status of purchases. It holds no names, email addresses,
          messages, photos or profile answers. We do not use an analytics
          company for this.
        </P>
      </Section>

      <Section id="visibility" title="Who can see it">
        <H3>People in Date</H3>
        <P>
          When your profile is visible, students at any university on Simetry
          can see it, not only students at yours, as long as your preferences
          match both ways. They see your first name, photos, university, faculty
          and the profile details you added. They do not see your email
          addresses, who you want to meet, whether you use Date, your religion
          or your political views.
        </P>
        <H3>Likes</H3>
        <P>
          Plus and Prime members can see the profiles of people who have liked
          them. Free members see how many there are, a heavily blurred picture
          and that person’s university. Prime members also see totals about
          their own profile, such as likes per photo and which universities
          likes come from. A university is named only once it accounts for at
          least three likes.
        </P>
        <H3>Your matches</H3>
        <P>
          Matches can chat with you, see which of their messages you have read
          and keep seeing your profile even if you hide it or turn Date off.
          From the match screen, either of you can share a picture showing both
          first names, main photos and university marks.
        </P>
        <H3>Friends plans</H3>
        <P>
          People a plan is open to can see the first name, main photo,
          university, faculty and bio of the host and the people in it, even
          those who do not use Date. Members of a plan’s group chat see what you
          write there, your reactions and how far you have read.
        </P>
        <P>
          A plan can be shared with a link. Anyone who has the link, even
          without an account, can see the plan’s title, type, day and free
          places. They do not see who takes part, the place or the university.
        </P>

        <H3>Simetry Talk</H3>
        <P>
          The people you talk with see your university, and your video if you
          choose video. They do not see your name, email address or profile.
        </P>
        <H3>Your controls</H3>
        <List
          items={[
            "Turn off “Show me in People” to stop appearing to new people. Plans you host stay visible.",
            "Prime members can turn on Incognito to appear only to people they have liked.",
            "Block someone so that you no longer see each other. They are not told.",
          ]}
        />
        <Note>
          Anyone who can see something can take a screenshot of it. Share only
          what you are comfortable with another person keeping.
        </Note>
      </Section>

      <Section id="moderation" title="Reports and moderation">
        <P>
          A report holds the reason you pick, the date and the internal account
          numbers of you and the person reported. It does not include your
          messages or photos. The person is not told who reported them.
          Authorised staff can dismiss a report, hide a profile or suspend an
          account.
        </P>
        <P>
          Authorised staff can look up a member by first name, email address or
          account number. They see the member’s first name, photos, university,
          bio and prompt answers, reports about them and who made those reports,
          account dates and status, and membership. Our staff tools do not show
          your likes, matches, religion, political views or who you want to
          meet. We log each time staff search, open a member or make a change,
          and why they hid a profile, suspended an account or gave a membership.
        </P>
        <P>
          For Simetry Talk, authorised staff can see the university email
          address of everyone who signed in, who said they would come in the
          evening, who is looking for someone, and who talked with whom, when
          and for how long. They use this to run Simetry Talk, keep it safe and
          see how it is used. They cannot see or hear a conversation. We log
          when staff read these addresses.
        </P>

        <P>
          Simetry can write to you in the app, as a chat called Simetry. Some
          messages are automatic, for example when our staff change your
          university or have looked at your report. Others are written by staff
          to everyone, a country or a university, never to one chosen person.
          Staff see who got an automatic message, whether it was read, and how
          many people read the others. Nobody reads the replies. Unmatch or
          block Simetry in the app to stop these messages.
        </P>
        <P>
          Our moderation tools do not show private messages. Messages are not
          end-to-end encrypted, so people who run our systems could technically
          reach them; we allow that only when it is needed to keep the service
          working and safe, or when the law requires it. We do not automatically
          scan photos or messages.
        </P>
      </Section>

      <Section id="sharing" title="Who else receives it">
        <P>
          We do not sell or rent your information. Besides the members described
          above, these parties receive some of it:
        </P>
        <Table
          columns={["Who", "What for"]}
          rows={[
            [
              "Hosting",
              "A hosting provider that runs our servers and database.",
            ],
            [
              "Photo and video storage",
              "A storage provider that stores profile photos, and the photos and videos sent in chats.",
            ],
            [
              "Email delivery",
              "An email service sends sign-in and verification codes, password reset instructions, a notice that our staff changed your university and updates on universities you asked about.",
            ],
            [
              "Apple",
              "Sign in with Apple, App Store purchases and delivery of optional notifications through APNs.",
            ],
            [
              "Google",
              "Google Sign-In, the data uses described below, and Google Play purchases and subscription checks on Android.",
            ],
            ["Microsoft", "Sign in with Microsoft, if you use it."],
            ["LinkedIn", "Sign in with LinkedIn, if you use it."],
            [
              "Vercel",
              "Hosts this website and the web app, and passes on what you send from them.",
            ],
            [
              "Authorities",
              "Police, courts or regulators, when the law requires it or to protect someone from serious harm.",
            ],
          ]}
        />
        <H3>Google Sign-In</H3>
        <P>
          If you sign in with Google, Simetry uses your account ID, email and
          any name provided. We do not request extra access to your phone number
          or location.
        </P>
        <P>
          On Android, Google Play services on your phone handles the sign-in. On
          iOS, Google’s privacy manifest for its sign-in SDK lists name, email,
          phone number and approximate location for app functionality, device ID
          and other usage data for analytics, and user ID and other data types
          for both. Google declares these categories as linked to you and not
          used for tracking. This list does not tell us which fields Google
          collects during any particular sign-in.
        </P>
        <P>
          Apple, Google, Microsoft, LinkedIn and Vercel handle information under
          their own privacy notices. If Simetry is ever merged or sold, we will
          tell you before your information comes under a different notice.
        </P>
      </Section>

      <Section id="transfers" title="Where it is stored">
        <P>
          Because we serve students in four countries, your information is
          likely to be stored or handled outside the country you live in. We
          send it abroad only where the destination protects it to a comparable
          standard, where a contract or other safeguard requires that
          protection, or with your consent, as the law of your country requires.
        </P>
      </Section>

      <Section id="retention" title="How long we keep it">
        <Table
          columns={["Information", "Kept"]}
          rows={[
            ["Sign-in codes", "30 minutes."],
            [
              "Requests from this website",
              "Up to one year, then deleted automatically.",
            ],
            ["Code request counts", "One day."],
            ["Sign-in sessions", "Seven days, or until you sign out."],
            [
              "Who talked with whom in Simetry Talk",
              "30 days after the conversation began.",
            ],
            ["Evenings you said you would come", "One day after that evening."],
            [
              "Push registration",
              "We check your session before sending. Turning off alerts or signing out does not itself erase the registration. It can be replaced or removed when a token becomes invalid, and is removed during account deletion.",
            ],
            [
              "Profile, photos and settings",
              "Until you change or remove them, or delete your account.",
            ],
            ["Likes, passes and matches", "Until you delete your account."],
            [
              "Friends plans",
              "Until the host deletes their account, including plans that ended or were cancelled. A cancelled plan’s cover photo is removed.",
            ],
            [
              "Chats",
              "Until you or the other person deletes their account. Unmatching or blocking removes a chat from both screens but not from our servers. You cannot delete single messages yet.",
            ],
            [
              "Messages from Simetry",
              "Until you delete your account. We keep what we wrote to a group, without who received it.",
            ],
            ["Reports about an active account", "While the account exists."],
            [
              "Staff log about your account",
              "While your account exists, and for two years after you delete it.",
            ],
            [
              "Statistics database",
              "Rebuilt from current records, normally once a day. Likes, matches, plans and messages are counted for about six months.",
            ],
            [
              "Missing universities suggested before signing in",
              "The university’s name and email domain, not linked to you. We have not set an end date.",
            ],
          ]}
        />
        <H3>When you delete your account</H3>
        <P>
          Your sign-in and university addresses, the link to Google, Apple,
          Microsoft or LinkedIn, profile, photos, likes, passes, matches, chats,
          the messages you sent in group chats, the plans you host, your join
          requests, university requests (those left on this website with the
          same addresses too) and purchase records linked to your account are
          removed. A one-to-one chat disappears for the other person too. The
          statistics database follows the next time it is rebuilt. This cannot
          be undone.
        </P>
        <P>
          We can retain an Apple transaction ID, event timestamp, app and store
          environment identifiers and revocation status separately, without your
          Simetry account ID, to process subscription updates in order.
        </P>
        <P>
          So that deleting an account is not a way past a block or a report, we
          keep the following for <strong>two years</strong>, then delete it
          automatically:
        </P>
        <List
          items={[
            "a scrambled, keyed fingerprint of your university address, from which the address cannot be read;",
            "blocks you made and blocks against you, linked to your old internal account number;",
            "the link between reports about you and that number;",
            "whether our staff hid your profile, and the staff log about that number.",
          ]}
        />
        <P>
          If a report about you is still open when you delete your account, we
          also keep a copy of your first name, campus, bio and main photo. Only
          authorised staff can see it, to decide on the report. We delete it
          when the last open report about you is resolved, or{" "}
          <strong>30 days</strong> after you delete your account, whichever
          comes first. If you come back before then, it stays with the report
          for the rest of those 30 days.
        </P>
        <P>
          If you come back within two years with the same university address,
          those blocks and reports, and any decision to hide your profile, apply
          to your new account. After two years a report that remains has its
          reason, its dates, its outcome and who on our staff decided it, a
          report number and the account number of the person who made it, if
          they are still a member. It no longer points to you. We also keep your
          old internal account number on its own, as proof that the account was
          deleted.
        </P>
      </Section>

      <Section id="rights" title="Your choices and rights">
        <P>
          In the app you can edit or remove your photos and answers, hide your
          profile, unblock people and delete your account (Profile, then
          Settings, then Delete account).
        </P>
        <P>
          Depending on where you live, you can also ask us to give you access to
          or a copy of your information, correct it, delete it, limit or stop
          how we use it, move it to another service, or withdraw your consent.
          Write to <Mail address={operator.privacyEmail} /> from your Simetry
          email address. We may need to check that the request is yours, and it
          costs nothing unless the law allows a reasonable fee.
        </P>
        <P>
          Withdrawing consent does not undo what was done before, and may mean
          we can no longer provide part of the service.
        </P>
      </Section>

      <Section id="countries" title="Your country">
        <H3>Indonesia</H3>
        <P>
          Law No. 27 of 2022 on Personal Data Protection applies. You have the
          rights to information, access and a copy, correction, ending
          processing and deletion, withdrawing consent, objecting to automated
          decisions, restriction, portability and compensation. We act on
          requests for access, correction, restriction and withdrawal of consent
          within 3 × 24 hours. If your data is exposed, we tell you and the
          authority in writing within 3 × 24 hours. You may complain to the
          Ministry of Communication and Digital Affairs (Komdigi) or the
          personal data protection authority once it operates.
        </P>
        <H3>Singapore</H3>
        <P>
          The Personal Data Protection Act 2012 applies. You may ask for access
          and correction, and withdraw consent. We reply as soon as we can; if
          we need more than 30 days we tell you when to expect an answer. You
          may complain to the Personal Data Protection Commission at{" "}
          <A href="https://www.pdpc.gov.sg">pdpc.gov.sg</A>.
        </P>
        <H3>Malaysia</H3>
        <P>
          The Personal Data Protection Act 2010, as amended in 2024, applies.
          You may ask for access and correction, which we answer within 21 days,
          withdraw consent, ask us to stop processing that causes damage or
          distress, and, where technically possible, have your data sent to
          another service. You may complain to the Personal Data Protection
          Commissioner at <A href="https://www.pdp.gov.my">pdp.gov.my</A>.
        </P>
        <H3>Australia</H3>
        <P>
          We handle your information in line with the Privacy Act 1988 and the
          Australian Privacy Principles. You may ask for access and correction,
          and complain to us about how we handle your information; we respond
          within 30 days. If you are not satisfied, you may contact the Office
          of the Australian Information Commissioner at{" "}
          <A href="https://www.oaic.gov.au">oaic.gov.au</A>.
        </P>
      </Section>

      <Section id="security" title="Security">
        <P>
          Connections to Simetry are encrypted. Sign-in codes and session keys
          are stored in scrambled form, your phone keeps your sign-in in its
          secure storage, and each part of our system checks what you are
          allowed to see. No system is perfectly secure. If a breach is likely
          to harm you, we will tell you and the relevant authorities as the law
          requires.
        </P>
      </Section>

      <Section id="age" title="Age">
        <P>
          Simetry is only for people aged 18 or older. If you think a member is
          under 18, report them and choose “Under 18”, or write to{" "}
          <Mail address={operator.privacyEmail} />. We suspend accounts that
          belong to anyone under 18. See our{" "}
          <A href="/child-safety">child safety standards</A>.
        </P>
      </Section>

      <Section id="website" title="This website">
        <P>
          {waitlistOpen
            ? "This website has no accounts. Its one form, under Campuses, takes your email address and a university’s email domain, so that we can tell you when that university is added. We use them for that only and keep them for up to a year. To stop the form being abused, we briefly count requests by network address."
            : "This website has no accounts or forms."}{" "}
          It remembers in your browser’s session storage that you have seen the
          opening animation, so it does not play again in the same tab. It is in
          English unless you choose another language, and then one cookie
          remembers that choice for a year. We set no other cookies and use no
          analytics or advertising. Our web host, Vercel, may keep ordinary
          server logs, such as your network address and browser type. The people
          and conversations in pictures on this site are examples.
        </P>
        <P>
          The Simetry web app, where you can sign in, uses cookies only to keep
          you signed in, to finish signing up or signing in, and to remember
          your language. It uses no analytics or advertising cookies of ours. If
          Google sign-in is offered there, the button loads from Google.
        </P>
      </Section>

      <Section id="changes" title="Changes and contact">
        <P>
          When we change this notice we update the date above. If a change is
          important, we tell you by email or in the app before it applies.
        </P>
        <P>
          Questions or complaints: <Mail address={operator.privacyEmail} />. See
          also the <A href="/community">community guidelines</A> and{" "}
          <A href="/support">Support</A>.
        </P>
      </Section>
    </>
  ),
};
