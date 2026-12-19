import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import PortfolioGallery from '@/components/PortfolioGallery';

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Interior projects by Excel Constructions, Pune: living rooms, bedrooms, kitchens, furniture and wardrobes, and home renovations.',
  alternates: { canonical: '/portfolio' },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero title="Portfolio" />
      <section className="page-portfolio" aria-labelledby="pf-title">
        <div className="container">
          <div className="pf-head">
            <h2 id="pf-title">A Good Design Emerges When Imagination Meets Expertise</h2>
            <p>
              We rely on our professional knowledge and advanced experience in the design field to take our clients through the process of innovation with excellent customer service, in addition to our aesthetic design, project management and technical drawing skills.
            </p>
          </div>
          <PortfolioGallery />
        </div>
      </section>
    </>
  );
}
