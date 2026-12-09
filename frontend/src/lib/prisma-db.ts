import { cache } from "react";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient({ log: ["error", "warn"] });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export const getAllPhotographers = () => prisma.photographer.findMany();

// Deduplicated per request: used by both generateMetadata and the page.
export const getPhotographer = cache((id: number) =>
  prisma.photographer.findUnique({ where: { id } })
);

export const getPhotographerWithMedias = cache((id: number) =>
  prisma.photographer.findUnique({ where: { id }, include: { medias: true } })
);

export const incrementLikes = (mediaId: number) =>
  prisma.media.update({
    where: { id: mediaId },
    data: { likes: { increment: 1 } },
    select: { likes: true, photographerId: true },
  });
