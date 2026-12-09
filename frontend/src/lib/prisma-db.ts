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

export const getPhotographer = (id: number) =>
  prisma.photographer.findUnique({ where: { id } });

export const getAllMediasForPhotographer = (photographerId: number) =>
  prisma.media.findMany({ where: { photographerId } });

export const incrementLikes = (mediaId: number) =>
  prisma.media.update({
    where: { id: mediaId },
    data: { likes: { increment: 1 } },
    select: { likes: true, photographerId: true },
  });
