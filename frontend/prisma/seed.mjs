import { readFileSync } from "node:fs";
import { PrismaClient } from "@prisma/client";

const readJson = (file) =>
  JSON.parse(readFileSync(new URL(`./data/${file}`, import.meta.url), "utf8"));
const photographers = readJson("photographer.json");
const medias = readJson("media.json");

const prisma = new PrismaClient();

async function main() {
  const p = await prisma.photographer.createMany({
    data: photographers,
    skipDuplicates: true,
  });
  const m = await prisma.media.createMany({
    data: medias,
    skipDuplicates: true,
  });
  console.log(`Photographers inserted: ${p.count}, media inserted: ${m.count}`);

  // Ids are inserted explicitly, so realign the autoincrement sequences.
  for (const table of ["Photographer", "Media"]) {
    await prisma.$executeRawUnsafe(
      `SELECT setval(pg_get_serial_sequence('"${table}"', 'id'), COALESCE(MAX(id), 1)) FROM "${table}"`
    );
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
