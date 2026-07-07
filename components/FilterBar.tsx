"use client";

import { useRouter } from "next/navigation";
import { breedDisplayName } from "@/lib/dogApi";
import { SEXES, SIZES, STATUSES } from "@/lib/validation";

// "" means "no filter" for every field.
export type DogFilters = {
  status: string;
  breed: string;
  sex: string;
  size: string;
};

// Active chip colors mirror StatusBadge so the bar reads like the badges.
const statusChips: Record<string, { cls: string; label: string }> = {
  available: { cls: "bg-leaf text-parchment", label: "Available" },
  pending: { cls: "bg-kibble text-cocoa", label: "Pending" },
  adopted: { cls: "bg-fawn text-parchment", label: "Adopted ★" },
};

const selectClass =
  "rounded-lg border-3 border-cocoa bg-parchment px-3 py-1.5 text-cocoa focus:border-kibble focus:outline-none";

export default function FilterBar({
  breeds,
  filters,
}: {
  breeds: string[];
  filters: DogFilters;
}) {
  const router = useRouter();
  const hasFilters = Boolean(
    filters.status || filters.breed || filters.sex || filters.size
  );

  function apply(patch: Partial<DogFilters>) {
    const next = { ...filters, ...patch };
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(next)) {
      if (value) params.set(key, value);
    }
    const query = params.toString();
    router.replace(query ? `/?${query}` : "/", { scroll: false });
  }

  return (
    <div className="window mb-8 flex flex-wrap items-center gap-x-5 gap-y-3 p-4">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by status"
      >
        <button
          type="button"
          onClick={() => apply({ status: "" })}
          aria-pressed={filters.status === ""}
          className={`btn-key px-3 py-1 text-sm ${
            filters.status === ""
              ? "bg-cocoa text-parchment"
              : "bg-parchment text-cocoa"
          }`}
        >
          All
        </button>
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => apply({ status: filters.status === s ? "" : s })}
            aria-pressed={filters.status === s}
            className={`btn-key px-3 py-1 text-sm ${
              filters.status === s ? statusChips[s].cls : "bg-parchment text-cocoa"
            }`}
          >
            {statusChips[s].label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <select
          aria-label="Filter by breed"
          value={filters.breed}
          onChange={(e) => apply({ breed: e.target.value })}
          className={selectClass}
        >
          <option value="">All breeds</option>
          {breeds.map((b) => (
            <option key={b} value={b}>
              {breedDisplayName(b)}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by sex"
          value={filters.sex}
          onChange={(e) => apply({ sex: e.target.value })}
          className={selectClass}
        >
          <option value="">Any sex</option>
          {SEXES.map((s) => (
            <option key={s} value={s}>
              {s === "male" ? "♂ Male" : "♀ Female"}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by size"
          value={filters.size}
          onChange={(e) => apply({ size: e.target.value })}
          className={selectClass}
        >
          <option value="">Any size</option>
          {SIZES.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {hasFilters && (
        <button
          type="button"
          onClick={() => apply({ status: "", breed: "", sex: "", size: "" })}
          className="font-display font-semibold text-fawn hover:text-cocoa"
        >
          ✕ Clear
        </button>
      )}
    </div>
  );
}
