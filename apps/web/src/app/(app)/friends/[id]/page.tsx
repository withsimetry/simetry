import { notFound } from "next/navigation";
import { PlanPage } from "@/components/plans/plan-detail";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^[a-zA-Z0-9_-]{1,90}$/.test(id)) notFound();
  return <PlanPage key={id} id={id} />;
}
