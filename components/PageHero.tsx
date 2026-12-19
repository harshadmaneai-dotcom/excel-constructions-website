export default function PageHero({ title }: { title: string }) {
  return (
    <section className="page-hero" aria-label={title}>
      <h1 className="page-hero__title">{title}</h1>
    </section>
  );
}
