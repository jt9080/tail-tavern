import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { deleteDog, setDogStatus } from "@/app/actions";
import { breedDisplayName } from "@/lib/dogApi";
import { STATUSES, type DogStatus } from "@/lib/validation";
import DogPhoto from "@/components/DogPhoto";
import StatusBadge from "@/components/StatusBadge";
import DeleteDogButton from "@/components/DeleteDogButton";

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="rounded-lg border-2 border-cocoa bg-biscuit px-3 py-2">
      <dt className="font-display text-sm text-fawn">{label}</dt>
      <dd className={`font-display text-lg font-semibold capitalize ${accent ?? ""}`}>
        {value}
      </dd>
    </div>
  );
}

export default async function DogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const dogId = Number(id);
  if (!Number.isInteger(dogId)) notFound();

  const dog = await prisma.dog.findUnique({ where: { id: dogId } });
  if (!dog) notFound();

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-10">
      <Link href="/" className="font-display font-semibold text-kibble hover:underline">
        ◀ Back to the tavern
      </Link>

      <div className="window mt-5 p-3 md:flex md:gap-5">
        <div className="relative shrink-0 overflow-hidden rounded-lg border-2 border-cocoa md:w-[45%]">
          <DogPhoto
            src={dog.photoUrl}
            alt={`Photo of ${dog.name}`}
            className="h-72 w-full md:h-full md:min-h-96"
          />
          <span className="absolute left-2 top-2">
            <StatusBadge status={dog.status} />
          </span>
        </div>

        <div className="flex-1 space-y-5 p-3 pt-5 md:py-4">
          <div>
            <h1 className="font-display text-4xl font-bold">{dog.name}</h1>
            <p className="mt-1 text-lg text-fawn">{breedDisplayName(dog.breed)}</p>
          </div>

          <dl className="grid grid-cols-3 gap-3">
            <Stat label="Age" value={`${dog.age} ${dog.age === 1 ? "yr" : "yrs"}`} />
            <Stat
              label="Sex"
              value={dog.sex === "male" ? "♂ Male" : "♀ Female"}
              accent={dog.sex === "male" ? "text-sky" : "text-blossom"}
            />
            <Stat label="Size" value={dog.size} />
          </dl>

          {dog.description && (
            <div className="relative rounded-xl border-3 border-cocoa bg-biscuit p-4 pt-5">
              <span className="absolute -top-3.5 left-3 rounded-md border-2 border-cocoa bg-parchment px-2 font-display text-sm font-semibold">
                About
              </span>
              <p className="leading-relaxed">{dog.description}</p>
            </div>
          )}

          <div>
            <p className="mb-2 font-display text-sm font-semibold text-fawn">
              Status
            </p>
            <div className="flex flex-wrap gap-2.5">
              {STATUSES.map((status) => (
                <form
                  key={status}
                  action={async () => {
                    "use server";
                    await setDogStatus(dog.id, status as DogStatus);
                  }}
                >
                  <button
                    disabled={dog.status === status}
                    className={`btn-key px-3 py-1 text-sm capitalize ${
                      dog.status === status
                        ? "bg-leaf text-parchment"
                        : "bg-parchment text-fawn hover:text-cocoa"
                    }`}
                  >
                    {status}
                  </button>
                </form>
              ))}
            </div>
          </div>

          <div className="flex gap-3 border-t-2 border-dashed border-tan pt-4">
            <Link
              href={`/dogs/${dog.id}/edit`}
              className="btn-key bg-sky px-5 py-1.5 text-parchment"
            >
              Edit
            </Link>
            <DeleteDogButton
              dogName={dog.name}
              deleteAction={async () => {
                "use server";
                await deleteDog(dog.id);
              }}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
