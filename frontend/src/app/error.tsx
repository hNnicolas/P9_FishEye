"use client";

import Link from "next/link";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-8">
      <h1 className="text-4xl text-(--color-primary)">
        Une erreur est survenue
      </h1>
      <p className="mt-4">
        Le contenu n&apos;a pas pu être chargé. Réessayez dans un instant.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="rounded-md bg-(--color-primary) px-6 py-3 font-bold text-white"
        >
          Réessayer
        </button>
        <Link
          href="/"
          className="rounded-md border-2 border-(--color-primary) px-6 py-3 font-bold text-(--color-primary)"
        >
          Accueil
        </Link>
      </div>
    </main>
  );
}
