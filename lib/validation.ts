export const SEXES = ["male", "female"] as const;
export const SIZES = ["small", "medium", "large"] as const;
export const STATUSES = ["available", "pending", "adopted"] as const;

export type DogStatus = (typeof STATUSES)[number];

export type DogInput = {
  name: string;
  breed: string;
  age: number;
  sex: string;
  size: string;
  photoUrl: string | null;
  description: string | null;
};

export type ValidationResult =
  | { ok: true; data: DogInput }
  | { ok: false; error: string };

export function validateDogForm(formData: FormData): ValidationResult {
  const name = String(formData.get("name") ?? "").trim();
  const breed = String(formData.get("breed") ?? "").trim();
  const ageRaw = String(formData.get("age") ?? "").trim();
  const sex = String(formData.get("sex") ?? "");
  const size = String(formData.get("size") ?? "");
  const photoUrl = String(formData.get("photoUrl") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  if (!name) return { ok: false, error: "Name is required." };
  if (!breed) return { ok: false, error: "Breed is required." };

  const age = Number(ageRaw);
  if (!ageRaw || !Number.isInteger(age) || age < 0 || age > 30) {
    return { ok: false, error: "Age must be a whole number between 0 and 30." };
  }
  if (!SEXES.includes(sex as (typeof SEXES)[number])) {
    return { ok: false, error: "Sex must be male or female." };
  }
  if (!SIZES.includes(size as (typeof SIZES)[number])) {
    return { ok: false, error: "Size must be small, medium, or large." };
  }

  return {
    ok: true,
    data: {
      name,
      breed,
      age,
      sex,
      size,
      photoUrl: photoUrl || null,
      description: description || null,
    },
  };
}
