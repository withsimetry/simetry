import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { localePath } from "@/i18n/config";
import { fill } from "@/i18n/fill";
import { getDictionary, getLocale } from "@/i18n/server";

const order = [
  "launch",
  "join",
  "missing",
  "people",
  "price",
  "email",
  "privacy",
  "safety",
  "friends",
] as const;

export async function QuestionsSection({
  campusCount,
  waitlist,
}: {
  campusCount: number;
  waitlist: boolean;
}) {
  const { questions: words } = await getDictionary();
  const answer = (key: (typeof order)[number]) =>
    key === "missing" && !waitlist
      ? words.missingWithoutForm
      : fill(words.items[key].answer, { count: campusCount });

  return (
    <section
      className="scroll-mt-[72px] px-[var(--gutter)] py-[var(--section-space)] text-center"
      id="questions"
      aria-labelledby="questions-title"
    >
      <h2 id="questions-title">{words.title}</h2>
      {/* Closed answers stay in the page for search engines and find-in-page. */}
      <Accordion
        className="mx-auto mt-8 max-w-3xl rounded-[32px] bg-surface px-8 py-3 text-left shadow-[var(--glass-shadow)] md:mt-12 max-[767px]:rounded-3xl max-[767px]:px-5 max-[767px]:py-1.5"
        hiddenUntilFound
      >
        {order.map((key) => (
          <AccordionItem key={key} value={key} className="last:border-b-0">
            <AccordionTrigger className="text-foreground max-[767px]:text-base">
              {words.items[key].question}
            </AccordionTrigger>
            <AccordionContent className="max-w-[60ch] pr-4 text-foreground-secondary">
              {answer(key)}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <a
        className="mt-5 inline-flex min-h-11 items-center text-base underline underline-offset-4 hover:text-accent"
        href={localePath(await getLocale(), "/support")}
      >
        {words.more}
      </a>
    </section>
  );
}
