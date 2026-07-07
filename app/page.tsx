import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { breedDisplayName } from "@/lib/dogApi";
import { SEXES, SIZES, STATUSES } from "@/lib/validation";
import DogPhoto from "@/components/DogPhoto";
import FilterBar, { type DogFilters } from "@/components/FilterBar";
import StatusBadge from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const param = (v: string | string[] | undefined) =>
    (Array.isArray(v) ? v[0] : v) ?? "";

  const pack = await prisma.dog.findMany({
    select: { status: true, breed: true },
  });
  const breeds = [...new Set(pack.map((d) => d.breed))].sort((a, b) =>
    breedDisplayName(a).localeCompare(breedDisplayName(b))
  );

  // Unknown query values (hand-edited URLs, stale links) fall back to "no filter".
  const filters: DogFilters = {
    status: STATUSES.includes(param(params.status) as (typeof STATUSES)[number])
      ? param(params.status)
      : "",
    breed: breeds.includes(param(params.breed)) ? param(params.breed) : "",
    sex: SEXES.includes(param(params.sex) as (typeof SEXES)[number])
      ? param(params.sex)
      : "",
    size: SIZES.includes(param(params.size) as (typeof SIZES)[number])
      ? param(params.size)
      : "",
  };
  const hasFilters = Boolean(
    filters.status || filters.breed || filters.sex || filters.size
  );

  const dogs = await prisma.dog.findMany({
    where: {
      ...(filters.status && { status: filters.status }),
      ...(filters.breed && { breed: filters.breed }),
      ...(filters.sex && { sex: filters.sex }),
      ...(filters.size && { size: filters.size }),
    },
    orderBy: { createdAt: "desc" },
  });
  const total = pack.length;
  const homed = pack.filter((d) => d.status === "adopted").length;

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="mb-8">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-kibble">
          🐾 Dog adoption board
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
          Choose your companion
        </h1>
        <p className="mt-3 max-w-2xl text-fawn">
          Every good dog at the tavern is waiting for a home. Meet the pack,
          pick a favorite, and take your new best friend with you.
        </p>
        {total > 0 && (
          <p className="mt-5 inline-block rounded-full border-2 border-cocoa bg-parchment px-4 py-1 font-display text-sm text-cocoa">
            {hasFilters
              ? `${dogs.length} of ${total} shown`
              : `${total} ${total === 1 ? "dog" : "dogs"} looking`}{" "}
            · {homed} homed
          </p>
        )}
      </div>

      {total === 0 ? (
        <div className="window mx-auto max-w-lg p-10 text-center">
          <p className="font-display text-xl font-semibold">
            The tavern is empty
          </p>
          <p className="mt-2 text-fawn">
            Add your first dog, or run{" "}
            <code className="text-kibble">npx prisma db seed</code> for a
            starter pack.
          </p>
          <Link
            href="/dogs/new"
            className="btn-key mt-6 inline-block bg-kibble px-5 py-2 text-cocoa"
          >
            + Add a dog
          </Link>
        </div>
      ) : (
        <>
          <FilterBar breeds={breeds} filters={filters} />

          {dogs.length === 0 ? (
            <div className="window mx-auto max-w-lg p-10 text-center">
              <p className="font-display text-xl font-semibold">
                No companions match
              </p>
              <p className="mt-2 text-fawn">
                Try loosening the filters to see more of the pack.
              </p>
              <Link
                href="/"
                className="btn-key mt-6 inline-block bg-kibble px-5 py-2 text-cocoa"
              >
                ✕ Clear filters
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {dogs.map((dog, i) => (
                <Link
                  key={dog.id}
                  href={`/dogs/${dog.id}`}
                  className="window group pop-in p-2.5 transition-transform duration-100 hover:-translate-y-1"
                  style={{ animationDelay: `${Math.min(i * 60, 600)}ms` }}
                >
                  <div className="relative overflow-hidden rounded-lg border-2 border-cocoa">
                    <DogPhoto
                      src={dog.photoUrl}
                      alt={`Photo of ${dog.name}`}
                      className="h-44 w-full"
                    />
                    <span className="absolute right-1.5 top-1.5">
                      <StatusBadge status={dog.status} />
                    </span>
                    <span className="heart-pop" aria-hidden>
                      ♥
                    </span>
                  </div>
                  <div className="px-1.5 pb-1 pt-3">
                    <h2 className="truncate font-display text-xl font-bold group-hover:text-kibble">
                      {dog.name}
                    </h2>
                    <p className="truncate text-fawn">
                      {breedDisplayName(dog.breed)}
                    </p>
                    <p className="mt-0.5 text-sm">
                      {dog.age} {dog.age === 1 ? "yr" : "yrs"} ·{" "}
                      <span className={dog.sex === "male" ? "text-sky" : "text-blossom"}>
                        {dog.sex === "male" ? "♂" : "♀"}
                      </span>{" "}
                      · {dog.size}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
