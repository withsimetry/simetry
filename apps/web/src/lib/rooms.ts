import type { Match, Payload, Plan, Summary } from "./social";

export type Room = {
  id: string;
  path: string;
  plan?: Plan;
  partner?: string;
  since?: string;
  summary?: Summary;
};
export function toRooms(matches: Match[], plans: Plan[]): Room[] {
  return [
    ...plans
      .filter(
        (p) =>
          p.status === "locked" &&
          (p.my_role === "member" || p.my_role === "host"),
      )
      .map((plan): Room => ({ plan, path: `plans/${plan.id}`, id: plan.id })),
    ...matches.map(
      (m): Room => ({
        partner: m.partner_id,
        since: m.matched_at,
        path: `matches/${m.id}`,
        id: m.id,
      }),
    ),
  ];
}
/** The latest message of each chat; the gateway takes fifty chats at a time. */
export async function readSummaries(
  list: Room[],
  ask: (body: object) => Promise<Payload>,
) {
  const map: Record<string, Summary> = {};
  for (let i = 0; i < list.length; i += 50) {
    const chunk = list.slice(i, i + 50);
    const out = await ask({
      match_ids: chunk.filter((r) => !r.plan).map((r) => r.id),
      plan_ids: chunk.filter((r) => r.plan).map((r) => r.id),
    });
    for (const item of out.conversations ?? []) map[item.room_id] = item;
  }
  return map;
}
const at = (r: Room) => r.summary?.last_message?.sent_at || r.since || "";
export const newest = (list: Room[], latest?: Record<string, Summary>) =>
  list
    .map((r) => ({ ...r, summary: latest?.[r.id] }))
    .sort((a, b) => at(b).localeCompare(at(a)));
