import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { Icon } from '@/components/Icons';
import PageHero from '@/components/PageHero';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Excel Constructions, Sadashiv Peth, Pune. Call +91 80879 92308 or email excelconstructionspune@gmail.com for construction and interiors.',
  alternates: { canonical: '/contact-us' },
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" />

      <section className="contact-cards" aria-label="Contact details">
        <div className="container">
          <ul className="cc-grid">
            <li className="cc-card">
              <Icon name="map-pin" size={44} strokeWidth={1.2} />
              <h4>Our Location</h4>
              <p>
                <a href={site.mapLink} target="_blank" rel="noopener noreferrer">
                  {site.addressLines[0]}<br />{site.addressLines[1]}
                </a>
              </p>
            </li>
            <li className="cc-card">
              <Icon name="phone" size={44} strokeWidth={1.2} />
              <h4>Phone</h4>
              <p><a href={site.phoneHref}>{site.phoneLabel}</a></p>
            </li>
            <li className="cc-card">
              <Icon name="mail" size={44} strokeWidth={1.2} />
              <h4>Email</h4>
              <p>
                <a href={site.emailHref}>{site.email}</a><br />
                <a href={site.websiteUrl} target="_blank" rel="noopener noreferrer">{site.website}</a>
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="contact-main" aria-labelledby="contact-title">
        <div className="container contact-main__grid">
          <div className="contact-main__intro">
            <h2 id="contact-title">Experience The Difference With Our Customer Service</h2>
            <p>
              Planning a new home, a renovation or a turnkey interior project in Pune? Share your requirements with us and our team will get back to you with a plan that fits your space, taste and budget. We are happy to meet you at our Sadashiv Peth office or visit your site.
            </p>
            <ul className="social-row">
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Icon name="instagram" size={18} />
                </a>
              </li>
              <li>
                <a href={site.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <Icon name="youtube" size={18} />
                </a>
              </li>
              <li>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <Icon name="whatsapp" size={18} />
                </a>
              </li>
            </ul>
          </div>
          <div className="contact-main__form">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="contact-map" aria-label="Office location map">
        <div className="container">
          <div className="map-frame">
            <iframe
              title="Map of Excel Constructions & Interior Designers, 1995 Madiwale Colony, Sadashiv Peth, Pune 411030"
              src={site.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
