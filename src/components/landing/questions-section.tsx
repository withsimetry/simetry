import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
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
      className="scroll-mt-[72px] px-[var(--gutter)] py-[var(--section-space)]"
      id="questions"
      aria-labelledby="questions-title"
    >
      <div className="mx-auto grid max-w-7xl gap-16 min-[992px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] max-[991px]:gap-8 max-[767px]:gap-4">
        {/* Stays beside the list while it scrolls by. */}
        <header className="self-start min-[992px]:sticky min-[992px]:top-32">
          <h2 className="text-balance" id="questions-title">
            {words.title}
          </h2>
          <a
            className="mt-5 inline-flex min-h-11 items-center text-base text-foreground-secondary underline decoration-[rgb(var(--scrim-rgb)/25%)] underline-offset-[6px] transition-colors duration-300 hover:text-foreground hover:decoration-foreground max-[767px]:mt-2"
            href={localePath(await getLocale(), "/support")}
          >
            {words.more}
          </a>
        </header>
        {/* Closed answers stay in the page for search engines and
            find-in-page. */}
        <Accordion defaultValue={[order[0]]} hiddenUntilFound>
          {order.map((key) => (
            <AccordionItem key={key} value={key} className="last:border-b-0">
              <AccordionPrimitive.Header className="m-0 flex">
                <AccordionPrimitive.Trigger className="group flex flex-1 cursor-pointer items-center justify-between gap-8 rounded-lg py-7 text-left text-[26px] leading-[1.25] tracking-[-0.02em] text-foreground-muted transition-colors duration-300 ease-[var(--ease-roll)] outline-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus focus-visible:outline-solid aria-expanded:text-foreground max-[767px]:gap-5 max-[767px]:py-5 max-[767px]:text-[20px]">
                  {words.items[key].question}
                  {/* A plus whose upright folds into a minus. */}
                  <span
                    aria-hidden="true"
                    className="relative size-5 shrink-0 before:absolute before:inset-x-0 before:top-[calc(50%-1px)] before:h-0.5 before:bg-current after:absolute after:inset-y-0 after:left-[calc(50%-1px)] after:w-0.5 after:bg-current after:transition-[scale] after:duration-500 after:ease-[var(--ease-roll)] group-aria-expanded:after:scale-y-0 motion-reduce:after:transition-none max-[767px]:size-4"
                  />
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionContent className="max-w-[38rem] pr-10 pb-8 text-lg leading-[1.6] text-foreground-secondary max-[767px]:pr-6 max-[767px]:pb-6 max-[767px]:text-base">
                {answer(key)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
