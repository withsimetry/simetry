import { cacheLife } from "next/cache";
import { campusRollout } from "@/data/campus-rollout";
import { callSimetryApi } from "@/lib/simetry-api";

export type CampusCountry = (typeof campusRollout)[number];

type ListedCampus = {
  id: string;
  name: string;
  country: string;
  short_name: string;
};

// The last list the backend gave this server, kept for when it stops answering.
let lastListed: CampusCountry[] | undefined;

/**
 * The universities to show, by country. The backend decides which ones there
 * are and what they are called. The copy generated into the code is used until
 * it has answered, and it also sets the order and says which have a logo.
 */
export async function campusCountries(): Promise<CampusCountry[]> {
  "use cache";
  cacheLife("minutes");
  if (!process.env.SIMETRY_API_URL) return campusRollout;
  try {
    const { status, body } = await callSimetryApi("/v1/campuses");
    if (status !== 200) throw new Error(`the API answered ${status}`);
    lastListed = byCountry(JSON.parse(body).campuses);
  } catch (error) {
    console.error("campus list: using the saved copy", error);
  }
  return lastListed ?? campusRollout;
}

function byCountry(listed: ListedCampus[]) {
  const countries = campusRollout.map(({ code, name, universities }) => {
    const saved = new Map(
      universities.map((university, index) => [
        university.id,
        { index, logo: university.logo },
      ]),
    );
    // A university the copy does not have yet goes last, by name.
    const place = (id: string) => saved.get(id)?.index ?? universities.length;
    return {
      code,
      name,
      universities: listed
        .filter((campus) => campus.country === code && campus.short_name)
        .sort(
          (a, b) => place(a.id) - place(b.id) || a.name.localeCompare(b.name),
        )
        .map(({ id, name, short_name }) => ({
          id,
          name,
          short: short_name,
          logo: saved.get(id)?.logo ?? null,
        })),
    };
  });
  const shown = countries.filter(({ universities }) => universities.length);
  // An empty answer, or one from a backend that names no countries.
  if (!shown.length) throw new Error("the API listed no campus");
  return shown;
}
