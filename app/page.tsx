import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { breedDisplayName } from "@/lib/dogApi";
import DogPhoto from "@/components/DogPhoto";
import StatusBadge from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const dogs = await prisma.dog.findMany({ orderBy: { createdAt: "desc" } });
  const homed = dogs.filter((d) => d.status === "adopted").length;

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="font-display text-3xl font-bold">
          Choose your companion
        </h1>
        <p className="text-fawn">
          {dogs.length} {dogs.length === 1 ? "dog" : "dogs"} · {homed} homed
        </p>
      </div>

      {dogs.length === 0 ? (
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
    </main>
  );
}
