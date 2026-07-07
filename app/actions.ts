"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { STATUSES, validateDogForm, type DogStatus } from "@/lib/validation";

export type FormState = { error: string } | null;

export async function createDog(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const result = validateDogForm(formData);
  if (!result.ok) return { error: result.error };

  const dog = await prisma.dog.create({ data: result.data });
  revalidatePath("/");
  redirect(`/dogs/${dog.id}`);
}

export async function updateDog(
  id: number,
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const result = validateDogForm(formData);
  if (!result.ok) return { error: result.error };

  await prisma.dog.update({ where: { id }, data: result.data });
  revalidatePath("/");
  revalidatePath(`/dogs/${id}`);
  redirect(`/dogs/${id}`);
}

export async function setDogStatus(id: number, status: DogStatus) {
  if (!STATUSES.includes(status)) throw new Error(`Invalid status: ${status}`);
  await prisma.dog.update({ where: { id }, data: { status } });
  revalidatePath("/");
  revalidatePath(`/dogs/${id}`);
}

export async function deleteDog(id: number) {
  await prisma.dog.delete({ where: { id } });
  revalidatePath("/");
  redirect("/");
}
