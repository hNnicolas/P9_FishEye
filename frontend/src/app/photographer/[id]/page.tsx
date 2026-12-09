import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Media } from "../../types/media";
import PhotographerGalleryWrapper from "../../../components/PhotographerGalleryWrapper";
import ContactModalWrapper from "../../../components/ContactModalWrapper";
import { getPhotographerWithMedias } from "@/actions/photographer-actions";
import { getPhotographer } from "@/lib/prisma-db";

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
  const data = id ? await getPhotographerWithMedias(id) : null;

  if (!data) notFound();

  const { photographer, medias } = data;

  const mediasForGallery: Media[] = medias.map((m) => ({
    id: m.id,
    photographerId: m.photographerId,
    title: m.title,
    image: m.image ?? undefined,
    video: m.video ?? undefined,
    likes: m.likes,
    date: m.date,
  }));

  const totalLikes = medias.reduce((sum, m) => sum + m.likes, 0);

  return (
    <main className="max-w-6xl mx-auto p-4">
      <header
        className="flex items-center justify-between py-4 mb-8"
        role="banner"
      >
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded"
          aria-label="Retour à la page d’accueil"
        >
          <Image
            src="/logo.png"
            alt="Fisheye Homepage"
            width={150}
            height={50}
            priority
          />
        </Link>
      </header>

      <section
        className="flex flex-col md:flex-row items-center justify-between bg-[#FAFAFA] p-6 rounded-lg mb-8 h-[230px] md:h-auto"
        role="region"
        aria-labelledby={`photographer-${photographer.id}-title`}
        tabIndex={0}
      >
        <div
          className="text-center md:text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded p-2"
          role="group"
          aria-labelledby={`photographer-${photographer.id}-title`}
          tabIndex={0}
        >
          <h1
            id={`photographer-${photographer.id}-title`}
            className="text-5xl text-[var(--color-title)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded"
            tabIndex={0}
          >
            {photographer.name}
          </h1>

          <p
            className="text-[20px] text-[var(--color-primary)] mt-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded"
            tabIndex={0}
          >
            {photographer.city}, {photographer.country}
          </p>

          <p
            className="mt-4 text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded"
            tabIndex={0}
          >
            {photographer.tagline}
          </p>
        </div>

        <ContactModalWrapper photographerName={photographer.name} />

        <div
          className="relative w-36 h-36 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-full"
          tabIndex={0}
          aria-label={`Portrait de ${photographer.name}`}
        >
          <Image
            src={`/images/${photographer.portrait}`}
            alt={`Portrait de ${photographer.name}`}
            fill
            className="rounded-full object-cover -ml-[8px]"
            priority
          />
        </div>
      </section>

      <PhotographerGalleryWrapper
        medias={mediasForGallery}
        pricePerDay={photographer.price}
        totalLikes={totalLikes}
      />
    </main>
  );
}
