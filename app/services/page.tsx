import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { services } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Excel Constructions, Pune: turnkey construction, flat renovation, civil works, furniture, false ceiling, modular kitchen trolleys and Vastu Shastra.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Services" />
      <section className="page-services" aria-label="Our services">
        <div className="container">
          {services.map((s, i) => (
            <article key={s.slug} className={`svc-row${i % 2 === 1 ? ' svc-row--reverse' : ''}`} id={s.slug}>
              <div className="svc-row__media">
                <img src={s.image} alt={`${s.title} by Excel Constructions, Pune`} width={1000} height={640} loading={i < 2 ? 'eager' : 'lazy'} />
              </div>
              <div className="svc-row__panel">
                <h2>{s.title}</h2>
                {s.text.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
