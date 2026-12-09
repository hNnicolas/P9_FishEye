import PhotographerList from "@/components/PhotographerList";
import SiteLogo from "@/components/SiteLogo";
import { getAllPhotographers } from "@/lib/prisma-db";

export const revalidate = 3600;

const ORDER = [
  "Mimi Keel",
  "Ellie-Rose Wilkens",
  "Tracy Galindo",
  "Nabeel Bradford",
  "Rhode Dubois",
  "Marcel Nikolic",
];

const rank = (name: string) => {
  const index = ORDER.indexOf(name);
  return index === -1 ? ORDER.length : index;
};

export default async function HomePage() {
  const photographers = (await getAllPhotographers()).sort(
    (a, b) => rank(a.name) - rank(b.name)
  );

  return (
    <>
      <header className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-6 sm:flex-row sm:justify-between sm:px-8">
        <SiteLogo />
        <h1 className="text-2xl text-(--color-primary) sm:text-[28px]">
          Nos photographes
        </h1>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-4 pb-12 sm:px-8">
        {photographers.length > 0 ? (
          <PhotographerList photographers={photographers} />
        ) : (
          <p className="mt-12 text-center">
            Aucun photographe n&apos;est disponible pour le moment.
          </p>
        )}
      </main>
    </>
  );
}
