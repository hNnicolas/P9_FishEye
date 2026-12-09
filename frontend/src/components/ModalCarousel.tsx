"use client";

import Image from "next/image";
import { Media, mediaSrc } from "@/app/types/media";
import Modal from "./Modal";

type Props = {
  medias: Media[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

export default function ModalCarousel({
  medias,
  index,
  onIndexChange,
  onClose,
}: Props) {
  const media = medias[index];
  const count = medias.length;
  const previous = () => onIndexChange((index - 1 + count) % count);
  const next = () => onIndexChange((index + 1) % count);

  return (
    <Modal
      open
      onClose={onClose}
      labelledBy="lightbox-title"
      className="h-dvh max-h-none w-dvw max-w-none bg-white"
      onKeyDown={(e) => {
        if (e.target instanceof HTMLVideoElement) return;
        if (e.key === "ArrowLeft") previous();
        if (e.key === "ArrowRight") next();
      }}
    >
      <div className="grid h-full grid-cols-[auto_1fr_auto] items-center gap-2 p-2 sm:gap-6 sm:p-6">
        <button
          type="button"
          onClick={previous}
          aria-label="Média précédent"
          className="rounded p-2"
        >
          <Image src="/icons/arrow-left.png" alt="" width={32} height={32} />
        </button>

        <figure className="flex h-full min-h-0 flex-col items-center justify-center">
          <div className="relative min-h-0 w-full flex-1">
            {media.image ? (
              <Image
                key={media.id}
                src={mediaSrc(media)}
                alt={media.title}
                fill
                sizes="90vw"
                className="rounded-md object-contain"
              />
            ) : (
              <video
                key={media.id}
                src={mediaSrc(media)}
                controls
                playsInline
                aria-label={media.title}
                className="mx-auto h-full rounded-md object-contain"
              />
            )}
          </div>
          <figcaption
            id="lightbox-title"
            aria-live="polite"
            className="mt-3 self-start text-2xl text-(--color-primary)"
          >
            {media.title}
            <span className="sr-only">
              {`, média ${index + 1} sur ${count}`}
            </span>
          </figcaption>
        </figure>

        <div className="flex h-full flex-col">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la visionneuse"
            autoFocus
            className="self-end rounded p-2"
          >
            <Image src="/icons/close_modal.png" alt="" width={32} height={32} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Média suivant"
            className="my-auto rounded p-2"
          >
            <Image src="/icons/arrow-right.png" alt="" width={32} height={32} />
          </button>
        </div>
      </div>
    </Modal>
  );
}
