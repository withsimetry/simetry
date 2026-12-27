import { notFound } from "next/navigation";
import { LikePage } from "@/components/people/likes";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^[a-zA-Z0-9_-]{1,90}$/.test(id)) notFound();
  return <LikePage key={id} id={id} />;
}
