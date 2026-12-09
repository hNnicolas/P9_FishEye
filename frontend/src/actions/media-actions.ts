"use server";

import { revalidatePath } from "next/cache";
import { incrementLikes } from "@/lib/prisma-db";

export async function incrementMediaLike(mediaId: number) {
  if (!Number.isInteger(mediaId)) throw new Error("Invalid media id");

  const { likes, photographerId } = await incrementLikes(mediaId);
  revalidatePath(`/photographer/${photographerId}`);

  return likes;
}
