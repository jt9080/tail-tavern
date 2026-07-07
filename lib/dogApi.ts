// Helpers for the free dog.ceo API.
// Breeds are stored in the DB as their dog.ceo path (e.g. "hound/afghan")
// and prettified for display with breedDisplayName().

type BreedsResponse = { message: Record<string, string[]>; status: string };
type ImageResponse = { message: string; status: string };

// Used when dog.ceo is unreachable, so the breed dropdown always works.
export const FALLBACK_BREEDS = [
  "labrador", "retriever/golden", "germanshepherd", "bulldog/french",
  "bulldog/english", "beagle", "poodle/standard", "poodle/toy", "rottweiler",
  "dachshund", "corgi", "husky", "boxer", "pug", "shiba", "chihuahua",
  "pomeranian", "collie/border", "australian/shepherd", "spaniel/cocker",
  "schnauzer/miniature", "greatdane", "dobermann", "bernese", "samoyed",
  "malamute", "terrier/westhighland", "terrier/yorkshire", "shihtzu", "maltese",
];

// Generic dog photos when dog.ceo is down (placedog serves real dog photos).
export function fallbackPhotoUrl(seed: number): string {
  return `https://placedog.net/640/480?id=${(seed % 200) + 1}`;
}

export async function getBreedPaths(): Promise<string[]> {
  try {
    const res = await fetch("https://dog.ceo/api/breeds/list/all", {
      next: { revalidate: 86400 },
    });
    if (!res.ok) throw new Error(`dog.ceo breeds request failed: ${res.status}`);
    const data: BreedsResponse = await res.json();
    const paths: string[] = [];
    for (const [breed, subBreeds] of Object.entries(data.message)) {
      if (subBreeds.length === 0) {
        paths.push(breed);
      } else {
        for (const sub of subBreeds) paths.push(`${breed}/${sub}`);
      }
    }
    return paths.sort((a, b) =>
      breedDisplayName(a).localeCompare(breedDisplayName(b))
    );
  } catch {
    return [...FALLBACK_BREEDS].sort((a, b) =>
      breedDisplayName(a).localeCompare(breedDisplayName(b))
    );
  }
}

export type BreedPhoto = { url: string; source: "dog.ceo" | "wikipedia" | "generic" };

const WIKI_HEADERS = {
  headers: { "User-Agent": "TailTavern/1.0 (learning project)" },
};

// Layered photo lookup: dog.ceo (random, breed-accurate) -> Wikipedia
// (breed article lead image) -> placedog (generic dog photo).
export async function getBreedPhoto(breedPath: string): Promise<BreedPhoto> {
  try {
    const res = await fetch(
      `https://dog.ceo/api/breed/${breedPath}/images/random`,
      { cache: "no-store", signal: AbortSignal.timeout(3000) }
    );
    if (!res.ok) throw new Error(String(res.status));
    const data: ImageResponse = await res.json();
    return { url: data.message, source: "dog.ceo" };
  } catch {
    // fall through to Wikipedia
  }

  // Wikipedia's title search is a prefix matcher: "Boxer dog" finds
  // "Boxer (dog)" but "Dachshund dog" finds nothing — so try both forms.
  const name = breedDisplayName(breedPath);
  for (const q of [`${name} dog`, name]) {
    try {
      const search = await fetch(
        `https://en.wikipedia.org/w/rest.php/v1/search/title?q=${encodeURIComponent(q)}&limit=1`,
        { ...WIKI_HEADERS, signal: AbortSignal.timeout(4000) }
      );
      const searchData = await search.json();
      const title: string | undefined = searchData.pages?.[0]?.title;
      if (!title) continue;
      const summary = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`,
        { ...WIKI_HEADERS, signal: AbortSignal.timeout(4000) }
      );
      const summaryData = await summary.json();
      const thumb: string | undefined = summaryData.thumbnail?.source;
      if (!thumb) continue;
      // Wikimedia only serves a fixed set of thumb sizes; 500px is allowed.
      return { url: thumb.replace(/\/330px-/, "/500px-"), source: "wikipedia" };
    } catch {
      // try the next query form, then fall through to generic
    }
  }

  return {
    url: fallbackPhotoUrl(Math.floor(Math.random() * 200)),
    source: "generic",
  };
}

// "hound/afghan" -> "Afghan Hound", "pug" -> "Pug"
export function breedDisplayName(breedPath: string): string {
  const [main, sub] = breedPath.split("/");
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  return sub ? `${cap(sub)} ${cap(main)}` : cap(main);
}
