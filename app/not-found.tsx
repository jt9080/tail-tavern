import Link from "next/link";
import PixelDog from "@/components/PixelDog";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-lg px-6 py-24 text-center">
      <div className="window p-10">
        <div className="flex justify-center">
          <PixelDog size={64} />
        </div>
        <p className="mt-4 font-display text-2xl font-bold">
          This pup wandered off the map
        </p>
        <p className="mt-2 text-fawn">
          There&apos;s nothing at this address (404).
        </p>
        <Link
          href="/"
          className="btn-key mt-7 inline-block bg-kibble px-5 py-2 text-cocoa"
        >
          ◀ Back to the tavern
        </Link>
      </div>
    </main>
  );
}
