import { notFound } from "next/navigation";
import { Ready } from "@/components/app/first";
import { ChatRoom } from "@/components/chats/room";
import { firstThread } from "@/lib/first";

export default async function Page({
  params,
}: {
  params: Promise<{ kind: string; id: string }>;
}) {
  const { kind, id } = await params;
  if (
    (kind !== "matches" && kind !== "plans") ||
    !/^[a-zA-Z0-9_-]{1,90}$/.test(id)
  )
    notFound();
  return (
    <Ready first={await firstThread(kind, id)}>
      <ChatRoom key={id} path={`${kind}/${id}`} />
    </Ready>
  );
}
