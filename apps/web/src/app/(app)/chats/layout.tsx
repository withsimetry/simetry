import { Ready } from "@/components/app/first";
import { Chats } from "@/components/chats/chats";
import { firstChats } from "@/lib/first";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Ready first={await firstChats()}>
      <Chats>{children}</Chats>
    </Ready>
  );
}
