import { Ready } from "@/components/app/first";
import { PlansPage } from "@/components/plans/plans";
import { firstPlans } from "@/lib/first";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<object>;
}) {
  const plain = !Object.keys(await searchParams).length;
  return (
    <Ready first={plain ? await firstPlans() : []}>
      <PlansPage />
    </Ready>
  );
}
