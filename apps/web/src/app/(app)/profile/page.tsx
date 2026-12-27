import { Ready } from "@/components/app/first";
import { ProfilePage } from "@/components/profile/profile";
import { member } from "@/lib/member";

export default async function Page() {
  const who = await member();
  return (
    <Ready
      first={[]}
      photo={who.state === "ready" ? who.profile.photo_ids?.[0] : undefined}
    >
      <ProfilePage />
    </Ready>
  );
}
