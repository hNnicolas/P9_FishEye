import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Media } from "@/app/types/media";
import ContactModalWrapper from "@/components/ContactModalWrapper";
import PhotographerGalleryWrapper from "@/components/PhotographerGalleryWrapper";
import SiteLogo from "@/components/SiteLogo";
import { getPhotographer, getPhotographerWithMedias } from "@/lib/prisma-db";

type Props = { params: Promise<{ id: string }> };

const parseId = (raw: string) => {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = parseId((await params).id);
  const photographer = id ? await getPhotographer(id) : null;
  if (!photographer) return { title: "Photographe introuvable | Fisheye" };

  const title = `${photographer.name} | Fisheye`;
  const description = `${photographer.name}, photographe à ${photographer.city} (${photographer.country}) — ${photographer.tagline}`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [`/images/${photographer.portrait}`],
    },
  };
}

export default async function PhotographerPage({ params }: Props) {
  const id = parseId((await params).id);
  const photographer = id ? await getPhotographerWithMedias(id) : null;

  if (!photographer) notFound();

  const medias: Media[] = photographer.medias.map((m) => ({
    id: m.id,
    title: m.title,
    likes: m.likes,
    date: m.date,
    image: m.image ?? undefined,
    video: m.video ?? undefined,
  }));

  return (
    <>
      <header className="mx-auto max-w-6xl px-4 py-6 sm:px-8">
        <SiteLogo />
      </header>

      <main id="main" className="mx-auto max-w-6xl px-4 pb-28 sm:px-8">
        <section
          aria-labelledby="photographer-name"
          className="mb-8 flex flex-col items-center gap-6 rounded-lg bg-[#FAFAFA] p-6 text-center md:flex-row md:justify-between md:text-left"
        >
          <div className="md:flex-1">
            <h1
              id="photographer-name"
              className="text-4xl text-(--color-title) sm:text-5xl"
            >
              {photographer.name}
            </h1>
            <p className="mt-3 text-xl text-(--color-primary)">
              {photographer.city}, {photographer.country}
            </p>
            <p className="mt-4 text-neutral-600">{photographer.tagline}</p>
          </div>

          <ContactModalWrapper photographerName={photographer.name} />

          <Image
            src={`/images/${photographer.portrait}`}
            alt={`Portrait de ${photographer.name}`}
            width={144}
            height={144}
            sizes="144px"
            priority
            className="h-36 w-36 rounded-full object-cover md:ml-auto"
          />
        </section>

        {medias.length > 0 ? (
          <PhotographerGalleryWrapper
            medias={medias}
            pricePerDay={photographer.price}
          />
        ) : (
          <p className="text-center">
            Ce photographe n&apos;a pas encore publié de média.
          </p>
        )}
      </main>
    </>
  );
}
