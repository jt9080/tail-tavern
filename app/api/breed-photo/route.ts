import { getBreedPhoto } from "@/lib/dogApi";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const breed = new URL(request.url).searchParams.get("breed");
  if (!breed || !/^[a-z]+(\/[a-z]+)?$/.test(breed)) {
    return Response.json({ error: "Invalid breed" }, { status: 400 });
  }
  const photo = await getBreedPhoto(breed);
  return Response.json(photo);
}
