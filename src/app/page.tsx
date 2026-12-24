export default function HomePage() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <section className="max-w-xl text-center" aria-labelledby="page-title">
        <p className="mb-4 text-sm tracking-[0.24em] text-[var(--color-olive)] uppercase">
          MÜHÜR Studio
        </p>
        <h1 id="page-title" className="text-4xl leading-tight text-[var(--color-burgundy)] sm:text-5xl">
          Her güzel hikâye bir davetle başlar.
        </h1>
        <p className="mt-6 text-lg leading-8 text-[var(--color-warm-brown)]">
          Dijital davetiye deneyimimizi özenle hazırlıyoruz.
        </p>
      </section>
    </main>
  );
}
