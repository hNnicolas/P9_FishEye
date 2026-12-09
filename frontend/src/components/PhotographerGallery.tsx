"use client";

import { useState } from "react";
import Image from "next/image";
import { Media, mediaSrc } from "@/app/types/media";
import ModalCarousel from "./ModalCarousel";

type Props = {
  medias: Media[];
  onLike: (media: Media) => void;
};

export default function PhotographerGallery({ medias, onLike }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section aria-labelledby="gallery-title">
      <h2 id="gallery-title" className="sr-only">
        Galerie
      </h2>

      <ul className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {medias.map((media, index) => (
          <li key={media.id}>
            <article aria-labelledby={`media-${media.id}-title`}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`${media.title}, ${
                  media.video ? "vidéo" : "photo"
                } — ouvrir en grand`}
                className="relative block aspect-[4/3] w-full overflow-hidden rounded-md bg-neutral-200"
              >
                {media.image ? (
                  <Image
                    src={mediaSrc(media)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"
                    priority={index < 3}
                    className="object-cover transition-transform hover:scale-105"
                  />
                ) : (
                  <>
                    <video
                      src={`${mediaSrc(media)}#t=0.1`}
                      preload="metadata"
                      muted
                      playsInline
                      aria-hidden="true"
                      tabIndex={-1}
                      className="h-full w-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-black/60 text-2xl text-white"
                    >
                      ▶
                    </span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-between gap-2 pt-2 text-xl text-(--color-primary)">
                <h3 id={`media-${media.id}-title`}>{media.title}</h3>
                <button
                  type="button"
                  onClick={() => onLike(media)}
                  aria-label={`${media.likes} likes. Aimer ${media.title}`}
                  className="flex shrink-0 items-center gap-1 rounded px-1 font-medium"
                >
                  <span aria-hidden="true">{media.likes}</span>
                  <Image src="/icons/likes.png" alt="" width={18} height={21} />
                </button>
              </div>
            </article>
          </li>
        ))}
      </ul>

      {openIndex !== null && (
        <ModalCarousel
          medias={medias}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </section>
  );
}
