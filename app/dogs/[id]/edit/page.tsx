import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updateDog } from "@/app/actions";
import { getBreedPaths } from "@/lib/dogApi";
import DogForm from "@/components/DogForm";

export default async function EditDogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const dogId = Number(id);
  if (!Number.isInteger(dogId)) notFound();

  const [dog, breeds] = await Promise.all([
    prisma.dog.findUnique({ where: { id: dogId } }),
    getBreedPaths(),
  ]);
  if (!dog) notFound();

  const updateAction = updateDog.bind(null, dog.id);
  // Make sure the dog's own breed stays selectable even if it's not in the list.
  const breedOptions = breeds.includes(dog.breed) ? breeds : [dog.breed, ...breeds];

  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-10">
      <h1 className="mb-6 font-display text-3xl font-bold">
        Edit {dog.name}
      </h1>
      <DogForm
        breeds={breedOptions}
        action={updateAction}
        initial={dog}
        cancelHref={`/dogs/${dog.id}`}
      />
    </main>
  );
}
