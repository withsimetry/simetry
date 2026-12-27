import "server-only";
import { readFile } from "node:fs/promises";
import { request } from "node:https";
import { cache } from "react";

export const planCategories = [
  "concert",
  "study",
  "sport",
  "food",
  "trip",
  "hangout",
] as const;

export type SharedPlan = {
  category: (typeof planCategories)[number];
  title: string;
  /** YYYY-MM-DD, or empty for any day. */
  date: string;
  spotsLeft: number;
  /** Whether every verified student may ask to join. */
  openToAll: boolean;
};

async function get(path: string) {
  // Only the local stack needs this: it signs its own certificate.
  const caFile = process.env.SIMETRY_API_CA;
  const ca = caFile
    ? await readFile(/* turbopackIgnore: true */ caFile)
    : undefined;
  return new Promise<{ status: number; body: string }>((resolve, reject) => {
    const call = request(
      new URL(path, process.env.SIMETRY_API_URL),
      { ca, timeout: 4000 },
      (response) => {
        let body = "";
        response.setEncoding("utf8");
        response.on("data", (part) => {
          body += part;
        });
        response.on("end", () =>
          resolve({ status: response.statusCode ?? 0, body }),
        );
        response.on("error", reject);
      },
    );
    call.on("timeout", () => call.destroy(new Error("timed out")));
    call.on("error", reject);
    call.end();
  });
}

/**
 * What a link may show of a plan: never who is in it, their campus or the
 * place. "closed" when nobody can join it any more or it was never shared, and
 * "unknown" when the backend cannot be asked, so the page still says something.
 */
export const readSharedPlan = cache(
  async (id: string): Promise<SharedPlan | "closed" | "unknown"> => {
    if (!process.env.SIMETRY_API_URL) return "unknown";
    try {
      const { status, body } = await get(`/v1/shared-plans/${id}`);
      if (status === 404) return "closed";
      if (status !== 200) {
        console.error(`shared plan: the API answered ${status}`);
        return "unknown";
      }
      const { plan } = JSON.parse(body);
      return {
        category: planCategories.includes(plan.category)
          ? plan.category
          : "hangout",
        title: plan.title,
        date: plan.date ?? "",
        spotsLeft: plan.spots_left ?? 0,
        openToAll: plan.open_to_all ?? false,
      };
    } catch {
      console.error("shared plan: the API could not be reached");
      return "unknown";
    }
  },
);
