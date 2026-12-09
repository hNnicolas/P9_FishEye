import Image from "next/image";
import Link from "next/link";
import { Photographer } from "@/app/types/photographer";

type Props = {
  photographer: Photographer;
  priority?: boolean;
};

export default function CardPhotographer({ photographer, priority }: Props) {
  return (
    <article className="text-center">
      <Link
        href={`/photographer/${photographer.id}`}
        className="group inline-block rounded-lg p-2"
      >
        <Image
          src={`/images/${photographer.portrait}`}
          alt=""
          width={192}
          height={192}
          sizes="192px"
          priority={priority}
          className="mx-auto mb-4 h-48 w-48 rounded-full object-cover shadow-md transition-transform group-hover:scale-105"
        />
        <h2 className="text-3xl text-(--color-title)">{photographer.name}</h2>
      </Link>

      <p className="text-(--color-primary)">
        {photographer.city}, {photographer.country}
      </p>
      <p className="mt-1">{photographer.tagline}</p>
      <p className="mt-1 text-(--color-gray)">{photographer.price}€/jour</p>
    </article>
  );
}
