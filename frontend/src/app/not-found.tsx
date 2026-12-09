import Link from "next/link";
import SiteLogo from "@/components/SiteLogo";

export default function NotFound() {
  return (
    <>
      <header className="mx-auto max-w-6xl px-4 py-6 sm:px-8">
        <SiteLogo />
      </header>
      <main id="main" className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-8">
        <h1 className="text-4xl text-(--color-primary)">Page introuvable</h1>
        <p className="mt-4">Ce photographe ou cette page n&apos;existe pas.</p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-md bg-(--color-primary) px-6 py-3 font-bold text-white"
        >
          Voir tous les photographes
        </Link>
      </main>
    </>
  );
}
