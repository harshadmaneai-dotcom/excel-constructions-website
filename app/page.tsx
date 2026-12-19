import Link from 'next/link';
import { Icon } from '@/components/Icons';
import Testimonials from '@/components/Testimonials';
import { features, homeServices, site, whyChoose } from '@/lib/site';

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero" aria-label="Introduction">
        <div className="hero__bg" role="img" aria-label="Bright living room and dining area designed by Excel Constructions, Pune" />
        <h1 className="hero__title">{site.tagline}</h1>
      </section>

      {/* Feature strip */}
      <section className="features" aria-label="Why clients choose Excel Constructions">
        <div className="container">
          <ul className="features__list">
            {features.map((f) => (
              <li key={f.title} className="feature">
                <span className="feature__icon"><Icon name={f.icon} size={34} strokeWidth={1.4} /></span>
                <div>
                  <h5>{f.title}</h5>
                  <p>{f.subtitle}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about" aria-labelledby="about-title">
        <div className="container about__grid">
          <div className="about__media">
            <img className="about__img1" src="/images/about-1.webp" alt="Living and dining room interior designed by Excel Constructions" width={1200} height={800} />
            <img className="about__img2" src="/images/about-2.webp" alt="Custom wooden door and hallway by Excel Constructions" width={900} height={1350} />
          </div>
          <div className="about__text">
            <h2 id="about-title">Design Is Our Passion, Perfection Is Our Goal, Satisfaction Is Our Guarantee</h2>
            <p>
              Excel Constructions and Interior Designers is the sister concern of Anant Promoters Builders and Contractors, established in 1976. With over four decades of experience and successful completion of around 21 redevelopment sites and a large number of renovation projects around Pune, we offer a complete range of civil services and high-end renovation and interior decorating services for commercial and residential projects throughout Pune.
            </p>
            <p>
              Each project receives personal attention from our experienced team of designers and civil engineers. We work closely with clients to plan the space, understand the needs of the occupants and choose the style that best suits every square foot of the available area.
            </p>
            <p>
              We follow the principle of simplicity in all our interior projects at the minimum possible cost. Client participation is encouraged in every phase, so the design feels like your own home and gives you peace of mind.
            </p>
            <Link href="/about-us" className="btn btn--arrow">
              <span>Read More</span>
              <Icon name="chevron-right" size={16} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA + Why choose */}
      <section className="band" aria-label="Why choose Excel Constructions">
        <div className="container band__grid">
          <div className="band__cta">
            <div className="band__cta-inner">
              <h2>Committed To Making Our Customers Delighted</h2>
              <Link href="/contact-us" className="btn">Request A Quote</Link>
            </div>
          </div>
          <div className="band__why">
            <h6>Why Choose</h6>
            <h2>Skilled Designers &amp; Craftsmen</h2>
            <ul className="why-list">
              {whyChoose.map((w) => (
                <li key={w.title} className="why-item">
                  <span className="why-item__icon"><Icon name={w.icon} size={30} strokeWidth={1.3} /></span>
                  <div>
                    <h4>{w.title}</h4>
                    <p>{w.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services" aria-labelledby="services-title">
        <div className="container">
          <div className="services__row">
            <div className="services__intro">
              <h2 id="services-title">We Offer A Wide Range Of Services</h2>
              <p>
                Specializing in turnkey construction, renovation and interior design for residential and commercial projects across Pune since 1976.
              </p>
              <Link href="/services" className="btn btn--arrow">
                <span>View All Services</span>
                <Icon name="chevron-right" size={16} strokeWidth={2.5} />
              </Link>
            </div>
            {homeServices.slice(0, 2).map((s) => (
              <Link key={s.slug} href="/services" className="svc-card">
                <img src={s.image} alt={`${s.short} by Excel Constructions, Pune`} loading="lazy" width={1000} height={640} />
                <div className="svc-card__bar">
                  <h5>{s.home}</h5>
                  <span className="svc-card__icon"><Icon name={s.icon} size={24} strokeWidth={1.5} /></span>
                </div>
              </Link>
            ))}
          </div>
          <div className="svc-grid">
            {homeServices.slice(2, 5).map((s) => (
              <Link key={s.slug} href="/services" className="svc-card">
                <img src={s.image} alt={`${s.short} by Excel Constructions, Pune`} loading="lazy" width={1000} height={640} />
                <div className="svc-card__bar">
                  <h5>{s.home}</h5>
                  <span className="svc-card__icon"><Icon name={s.icon} size={24} strokeWidth={1.5} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials" aria-labelledby="t-title">
        <div className="container">
          <h2 id="t-title" className="testimonials__title">Our Testimonies</h2>
        </div>
        <div className="container container--wide-x">
          <Testimonials />
        </div>
      </section>
    </>
  );
}
