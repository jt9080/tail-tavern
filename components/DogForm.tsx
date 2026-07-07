"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import type { FormState } from "@/app/actions";
import { breedDisplayName, fallbackPhotoUrl } from "@/lib/dogApi";
import { SEXES, SIZES } from "@/lib/validation";
import DogPhoto from "@/components/DogPhoto";

type DogFormValues = {
  name: string;
  breed: string;
  age: number;
  sex: string;
  size: string;
  photoUrl: string | null;
  description: string | null;
};

export default function DogForm({
  breeds,
  action,
  initial,
  cancelHref,
}: {
  breeds: string[];
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
  initial?: DogFormValues;
  cancelHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  const [breed, setBreed] = useState(initial?.breed ?? "");
  const [photoUrl, setPhotoUrl] = useState(initial?.photoUrl ?? "");
  const [fetchingPhoto, setFetchingPhoto] = useState(false);
  const [photoNote, setPhotoNote] = useState<string | null>(null);

  async function fetchPhoto() {
    if (!breed) {
      setPhotoNote("Pick a breed first.");
      return;
    }
    setFetchingPhoto(true);
    setPhotoNote(null);
    try {
      const res = await fetch(`/api/breed-photo?breed=${encodeURIComponent(breed)}`);
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      setPhotoUrl(data.url);
      if (data.source === "wikipedia") {
        setPhotoNote("Random photos are offline — this is the breed's reference photo.");
      } else if (data.source === "generic") {
        setPhotoNote("Breed photos are offline right now — used a generic dog photo.");
      }
    } catch {
      setPhotoUrl(fallbackPhotoUrl(Math.floor(Math.random() * 200)));
      setPhotoNote("Breed photos are offline right now — used a generic dog photo.");
    } finally {
      setFetchingPhoto(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border-3 border-cocoa bg-parchment px-3 py-1.5 text-cocoa placeholder:text-fawn/70 focus:border-kibble focus:outline-none";
  const labelClass = "mb-1.5 block font-display text-base font-semibold";

  return (
    <form action={formAction} className="window space-y-6 p-6">
      {state?.error && (
        <p className="rounded-lg border-3 border-brick bg-biscuit px-4 py-2.5 font-semibold text-brick">
          {state.error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name *
          </label>
          <input
            id="name"
            name="name"
            defaultValue={initial?.name}
            className={inputClass}
            placeholder="e.g. Biscuit"
          />
        </div>

        <div>
          <label htmlFor="breed" className={labelClass}>
            Breed *
          </label>
          <select
            id="breed"
            name="breed"
            value={breed}
            onChange={(e) => setBreed(e.target.value)}
            className={inputClass}
          >
            <option value="">Select a breed…</option>
            {breeds.map((b) => (
              <option key={b} value={b}>
                {breedDisplayName(b)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="age" className={labelClass}>
            Age (years) *
          </label>
          <input
            id="age"
            name="age"
            type="number"
            min={0}
            max={30}
            defaultValue={initial?.age}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="sex" className={labelClass}>
            Sex *
          </label>
          <select id="sex" name="sex" defaultValue={initial?.sex ?? "female"} className={inputClass}>
            {SEXES.map((s) => (
              <option key={s} value={s}>
                {s === "male" ? "Male" : "Female"}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="size" className={labelClass}>
            Size *
          </label>
          <select id="size" name="size" defaultValue={initial?.size ?? "medium"} className={inputClass}>
            {SIZES.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <span className={labelClass}>Photo</span>
        <div className="flex flex-col items-start gap-4 sm:flex-row">
          <div className="overflow-hidden rounded-lg border-2 border-cocoa">
            <DogPhoto
              key={photoUrl}
              src={photoUrl || null}
              alt="Dog photo preview"
              className="h-36 w-36 shrink-0"
            />
          </div>
          <div className="flex-1 space-y-2.5">
            <button
              type="button"
              onClick={fetchPhoto}
              disabled={fetchingPhoto}
              className="btn-key bg-kibble px-4 py-1.5 text-cocoa"
            >
              {fetchingPhoto ? "Fetching…" : photoUrl ? "🎲 Shuffle photo" : "🎲 Fetch a photo"}
            </button>
            <p className="text-sm text-fawn">
              Grabs a random photo of the selected breed — shuffle until you like one.
            </p>
            <input
              name="photoUrl"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="…or paste a photo URL"
              className={inputClass}
            />
            {photoNote && <p className="text-sm font-semibold text-kibble">{photoNote}</p>}
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>
          About
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          defaultValue={initial?.description ?? ""}
          className={inputClass}
          placeholder="Temperament, story, quirks…"
        />
      </div>

      <div className="flex items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={pending}
          className="btn-key bg-leaf px-6 py-2 text-parchment"
        >
          {pending ? "Saving…" : "Save dog"}
        </button>
        <Link
          href={cancelHref}
          className="font-display font-semibold text-fawn hover:text-cocoa"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
