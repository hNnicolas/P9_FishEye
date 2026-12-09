export default function Loading() {
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 py-6 sm:px-8">
      <p role="status" className="sr-only">
        Chargement du photographe…
      </p>
      <div aria-hidden="true" className="animate-pulse">
        <div className="mb-8 h-12 w-48 rounded bg-neutral-200" />
        <div className="mb-8 h-56 rounded-lg bg-neutral-100" />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="aspect-[4/3] rounded-md bg-neutral-200" />
          ))}
        </div>
      </div>
    </main>
  );
}
