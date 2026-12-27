import { Ready } from "@/components/app/first";
import { DatePage } from "@/components/people/date";
import { firstDate } from "@/lib/first";
import { member } from "@/lib/member";
import type { Payload } from "@/lib/social";

export default async function Page() {
  const who = await member();
  const first =
    who.state === "ready" && who.profile.visible ? await firstDate() : [];
  const deck = first.find(([key]) => key === "discovery")?.[1] as
    | Payload
    | undefined;
  return (
    <Ready first={first} photo={deck?.profiles?.[0]?.photo_ids?.[0]}>
      <DatePage />
    </Ready>
  );
}
