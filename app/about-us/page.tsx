import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icons';
import PageHero from '@/components/PageHero';
import { workSteps } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Excel Constructions is the sister concern of Anant Promoters Builders & Contractors (1976). 21 redevelopment sites and 500+ interiors across Pune.',
  alternates: { canonical: '/about-us' },
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" />

      <section className="page-about" aria-labelledby="about-page-title">
        <div className="container about__grid">
          <div className="about__media">
            <img className="about__img1" src="/images/about-1.webp" alt="Bright living and dining room interior by Excel Constructions" width={1200} height={800} />
            <img className="about__img2" src="/images/about-2.webp" alt="Custom wooden door and hallway by Excel Constructions" width={900} height={1350} />
          </div>
          <div className="about__text">
            <h2 id="about-page-title">Design Is Our Passion, Perfection Is Our Goal, Satisfaction Is Our Guarantee</h2>
            <p>
              Excel Constructions and Interior Designers is the sister concern of Anant Promoters Builders and Contractors, established in 1976. With over four decades of experience and successful completion of around 21 redevelopment sites and a large number of renovation projects around Pune, we offer a complete range of civil services and high-end renovation and interior decorating services for commercial and residential projects throughout Pune.
            </p>
            <p>
              We at Excel Constructions provide services on a turnkey basis, from government liaisoning and taking the necessary permissions from related authorities to the completion of your house or bungalow.
            </p>
            <p>
              While designing your home we pay attention to the key sections of your existing structure. We carry out space planning without damaging or disturbing the existing structure of your house. Our firm has expertise in giving a contemporary look to your house at the minimum possible charges, considering the client&apos;s needs, tastes and budget. Client participation is encouraged in every phase of the project.
            </p>
            <p>
              Whether it is a bedroom, bathroom, kitchen, living area or hallway in your home, or the office set up in a corporate building, our highly qualified professionals have unique and innovative design solutions for every type of project. We ensure that our designs and high-quality finishing create a wow effect when your guests enter your home for the first time, and peace of mind for the clients staying there.
            </p>
          </div>
        </div>
      </section>

      <section className="work" aria-labelledby="work-title">
        <div className="work__wave work__wave--top" aria-hidden="true">
          <svg viewBox="0 0 1440 70" preserveAspectRatio="none"><path fill="#ffffff" d="M0,0 L1440,0 L1440,34 C1160,72 900,6 640,30 C400,52 180,64 0,38 Z" /></svg>
        </div>
        <div className="container">
          <h2 id="work-title">How We Work</h2>
          <ul className="work-grid">
            {workSteps.map((s) => (
              <li key={s.title} className="work-item">
                <span className="work-item__icon"><Icon name={s.icon} size={58} strokeWidth={1.2} /></span>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="work__wave work__wave--bottom" aria-hidden="true">
          <svg viewBox="0 0 1440 70" preserveAspectRatio="none"><path fill="#ffffff" d="M0,70 L1440,70 L1440,36 C1160,-2 900,64 640,40 C400,18 180,6 0,32 Z" /></svg>
        </div>
      </section>

      <section className="founder" aria-labelledby="founder-title">
        <div className="container founder__grid">
          <div className="founder__text">
            <h2 id="founder-title">
              Excel Constructions And Interior Designers Is The Sister Concern Of Anant Promoters Builders And Contractors, Established In 1976. Over Four Decades, 21 Redevelopment Sites And 500+ Interior Projects Around Pune.
            </h2>
            <Link href="/contact-us" className="btn btn--arrow">
              <span>Request A Consultation</span>
              <Icon name="arrow-right" size={16} strokeWidth={2} />
            </Link>
          </div>
          <div className="founder__media">
            <img src="/images/founder.webp" alt="Living hall interior with television unit designed by Excel Constructions" width={1200} height={800} loading="lazy" />
          </div>
        </div>
      </section>
    </>
  );
}
