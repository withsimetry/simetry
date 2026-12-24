import { Calendar, MapPin, Users } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { LinkPage, linkTitle } from "@/components/common/link-page";
import { appLink } from "@/data/app-links";
import { regionTags } from "@/i18n/config";
import { fill } from "@/i18n/fill";
import { getDictionary, getLocale } from "@/i18n/server";
import { pageMetadata } from "@/lib/page-metadata";
import { readSharedPlan, type SharedPlan } from "@/lib/shared-plan";

// Each visit asks whether the plan is still open, so there is no shell to keep.
export const instant = false;

type Props = PageProps<"/[lang]/plan/[plan]">;

async function planOf(params: Props["params"]) {
  const { plan: id } = await params;
  if (!/^[a-f0-9]{32}$/.test(id)) notFound();
  await connection();
  return { id, plan: await readSharedPlan(id) };
}

async function dayOf({ date }: SharedPlan) {
  const { shared } = await getDictionary();
  if (!date) return shared.anyDay;
  return new Intl.DateTimeFormat(regionTags[await getLocale()], {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

async function spotsOf({ spotsLeft }: SharedPlan) {
  const { shared } = await getDictionary();
  if (spotsLeft === 0) return shared.full;
  if (spotsLeft === 1) return shared.oneSpot;
  return fill(shared.spots, { count: spotsLeft });
}

/** What the link looks like in a chat. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, plan } = await planOf(params);
  const { shared } = await getDictionary();
  const known = typeof plan === "object";
  return {
    ...pageMetadata({
      locale: await getLocale(),
      path: `/plan/${id}`,
      title: known
        ? plan.title
        : plan === "closed"
          ? shared.closedTitle
          : shared.planShare,
      description: known
        ? `${await dayOf(plan)} · ${await spotsOf(plan)}. ${shared.planAsk}`
        : plan === "closed"
          ? shared.closedBody
          : shared.planBody,
      imageAlt: shared.planShare,
      image: {
        path: `/og/plan-${known ? plan.category : "hangout"}.jpg`,
        type: "image/jpeg",
      },
    }),
    // For the people it was sent to, not for search engines.
    robots: { index: false, follow: false },
  };
}

export default async function PlanPage({ params }: Props) {
  const { id, plan } = await planOf(params);
  const { shared } = await getDictionary();
  const known = typeof plan === "object";
  const facts = known
    ? [
        { Icon: Calendar, title: await dayOf(plan) },
        {
          Icon: Users,
          title: await spotsOf(plan),
          body: plan.openToAll
            ? shared.all
            : `${shared.some}. ${shared.someBody}`,
        },
        { Icon: MapPin, title: shared.place, body: shared.placeBody },
      ]
    : [];
  return (
    <LinkPage
      path={`/plan/${id}`}
      image={{
        src: `/shared/plan-${known ? plan.category : "hangout"}.webp`,
        alt: "",
        className: "max-[767px]:aspect-[3/2]",
      }}
      appLink={appLink(`/plan/${id}`)}
    >
      {known ? (
        <>
          <p className="mt-0 mb-2 text-[15px] leading-[22px] text-foreground-secondary">
            {shared.planLabel}
          </p>
          <h1 className={linkTitle}>{plan.title}</h1>
          <ul className="mt-6 mb-0 grid list-none gap-4 p-0">
            {facts.map(({ Icon, title, body }) => (
              <li key={title} className="flex gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-muted">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="flex flex-col justify-center">
                  {title}
                  {body && (
                    <span className="text-[15px] leading-[22px] text-foreground-secondary">
                      {body}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h1 className={linkTitle}>
            {plan === "closed" ? shared.closedTitle : shared.planTitle}
          </h1>
          <p className="mt-3 mb-0 text-foreground-secondary">
            {plan === "closed" ? shared.closedBody : shared.planBody}
          </p>
        </>
      )}
    </LinkPage>
  );
}
