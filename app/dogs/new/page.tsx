import { createDog } from "@/app/actions";
import { getBreedPaths } from "@/lib/dogApi";
import DogForm from "@/components/DogForm";

export default async function NewDogPage() {
  const breeds = await getBreedPaths();

  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-10">
      <h1 className="mb-6 font-display text-3xl font-bold">
        A new challenger appears!
      </h1>
      <DogForm breeds={breeds} action={createDog} cancelHref="/" />
    </main>
  );
}
