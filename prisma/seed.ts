import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client";
import { getBreedPhoto } from "../lib/dogApi";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./prisma/dev.db",
});
const prisma = new PrismaClient({ adapter });

const dogs = [
  { name: "Biscuit", breed: "retriever/golden", age: 2, sex: "female", size: "large", status: "available", description: "Sunny personality, loves fetch and belly rubs. Great with kids." },
  { name: "Mochi", breed: "shiba", age: 3, sex: "male", size: "small", status: "available", description: "Independent but affectionate on his own terms. Very clean." },
  { name: "Luna", breed: "husky", age: 4, sex: "female", size: "large", status: "pending", description: "Talkative and dramatic. Needs a yard and a jogging partner." },
  { name: "Peanut", breed: "dachshund", age: 6, sex: "male", size: "small", status: "available", description: "Little dog, big opinions. Burrows under every blanket he finds." },
  { name: "Daisy", breed: "beagle", age: 1, sex: "female", size: "medium", status: "available", description: "Nose-driven explorer. Food-motivated and quick to learn." },
  { name: "Rocky", breed: "boxer", age: 5, sex: "male", size: "large", status: "adopted", description: "Goofy gentle giant. Already found his forever home!" },
  { name: "Willow", breed: "collie/border", age: 2, sex: "female", size: "medium", status: "available", description: "Smartest dog on the board. Needs a job or she'll invent one." },
  { name: "Ollie", breed: "pug", age: 7, sex: "male", size: "small", status: "available", description: "Professional napper and snack inspector. Low-energy companion." },
  { name: "Nala", breed: "germanshepherd", age: 3, sex: "female", size: "large", status: "pending", description: "Loyal and watchful. Knows sit, stay, paw, and dramatic sigh." },
  { name: "Ziggy", breed: "corgi", age: 2, sex: "male", size: "small", status: "available", description: "Maximum charisma on minimum legs. Herds anything that moves." },
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function main() {
  await prisma.dog.deleteMany();
  for (const dog of dogs) {
    const photo = await getBreedPhoto(dog.breed);
    await prisma.dog.create({ data: { ...dog, photoUrl: photo.url } });
    console.log(`Seeded ${dog.name} (${dog.breed}) — photo: ${photo.source}`);
    await sleep(3000); // stay under Wikipedia's rate limit
  }
  console.log(`\nDone: ${dogs.length} dogs on the board.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
