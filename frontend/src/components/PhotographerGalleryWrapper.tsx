"use client";

import { useMemo, useState } from "react";
import { Media } from "@/app/types/media";
import { incrementMediaLike } from "@/actions/media-actions";
import PhotographerGallery from "./PhotographerGallery";
import SortDropdown, { type SortKey } from "./SortDropdown";

type Props = {
  medias: Media[];
  pricePerDay: number;
};

const comparators: Record<SortKey, (a: Media, b: Media) => number> = {
  Popularité: (a, b) => b.likes - a.likes,
  Date: (a, b) => b.date.localeCompare(a.date),
  Titre: (a, b) => a.title.localeCompare(b.title, "fr"),
};

export default function PhotographerGalleryWrapper({
  medias: initialMedias,
  pricePerDay,
}: Props) {
  const [medias, setMedias] = useState(initialMedias);
  const [sortKey, setSortKey] = useState<SortKey>("Popularité");
  const [announcement, setAnnouncement] = useState("");

  const sortedMedias = useMemo(
    () => [...medias].sort(comparators[sortKey]),
    [medias, sortKey]
  );
  const totalLikes = useMemo(
    () => medias.reduce((sum, m) => sum + m.likes, 0),
    [medias]
  );

  const updateLikes = (id: number, update: (likes: number) => number) =>
    setMedias((prev) =>
      prev.map((m) => (m.id === id ? { ...m, likes: update(m.likes) } : m))
    );

  const handleLike = async (media: Media) => {
    updateLikes(media.id, (likes) => likes + 1);
    try {
      const likes = await incrementMediaLike(media.id);
      updateLikes(media.id, () => likes);
      setAnnouncement(`${media.title} : ${likes} likes`);
    } catch {
      updateLikes(media.id, (likes) => likes - 1);
      setAnnouncement(
        `Le like sur ${media.title} n'a pas pu être enregistré. Réessayez.`
      );
    }
  };

  return (
    <>
      <SortDropdown value={sortKey} onChange={setSortKey} />

      <PhotographerGallery medias={sortedMedias} onLike={handleLike} />

      <p role="status" className="sr-only">
        {announcement}
      </p>

      <aside
        aria-label="Statistiques du photographe"
        className="fixed right-4 bottom-0 z-10 flex items-center gap-8 rounded-t-md bg-(--color-secondary) px-6 py-3 text-lg font-bold text-black sm:right-8"
      >
        <p className="flex items-center gap-1">
          {totalLikes}
          <span className="sr-only">likes au total</span>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        </p>
        <p>{pricePerDay}€ / jour</p>
      </aside>
    </>
  );
}
